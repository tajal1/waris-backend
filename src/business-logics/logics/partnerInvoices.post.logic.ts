/* eslint-disable */
import { IRC } from 'lib-irc'
import { Logic, Method, Registerer } from 'lib-logic-injection-interface'
import { TPartnerInvoice } from '../stubs/partnerinvoice.type'
import { TOperationBill } from '../stubs/operationbill.type'
import { TPartnerInvoiceOperationBill } from '../stubs/partnerinvoiceoperationbill.type'
import { Transaction } from 'sequelize'
import { ERROR_CONSTANTS } from '../../private-modules/error/error.constants'
import { throwError } from '../../private-modules/error/customErrorThrow.service'

const createPartnerInvoice: Logic<any> = async (req: any, Model: any) => {
    const data = { ...req?.body, ...req?.params }
    const t: Transaction = await Model.sequelize.transaction()
    try {
        if (!data.operationbills) {
            // return Promise.reject({ message: 'please provide operationbills property' })
            throwError('please provide operationbills property', ERROR_CONSTANTS.NOT_EDITABLE.CODE)
        }
        const rOperationBills = await IRC.instance.getResource('OperationBills')
        let OperationBill: { count: number; rows: TOperationBill[] } = await rOperationBills?.get(
            {
                query: { query: JSON.stringify({ and: [{ id: data.operationbills }, { reviewStatus: 'OK' }] }) }
            },
            true
        )
        if (!(data.operationbills.length == OperationBill.rows.length)) {
            // return Promise.reject({ message: 'please provide only approved operationbills' })
            throwError('please provide only approved operationbills', ERROR_CONSTANTS.NOT_EDITABLE.CODE)
        }

        const partnerInvoice: TPartnerInvoice = await Model.createModel(data, t)

        const rPartnerInvoiceOperationBills = IRC.instance.getResource('PartnerInvoiceOperationBills')

        let operationBills: TPartnerInvoiceOperationBill[] = []
        for (let i = 0; i < data.operationbills.length; i++) {
            let PartnerInvoiceOperationBillsBody = {
                partnerInvoiceId: partnerInvoice.id,
                operationBillId: data.operationbills[i]
            }
            let temp: TPartnerInvoiceOperationBill = await rPartnerInvoiceOperationBills?.transact(
                'POST',
                PartnerInvoiceOperationBillsBody,
                t
            )
            operationBills.push(temp)
        }
        t.commit()
        return { partnerInvoice, partnerInvoiceOperationBills: operationBills }
    } catch (error) {
        console.log(error)
        await t.rollback()
        return Promise.reject(error)
    }
}

Registerer.instance.register('PartnerInvoice', Method.post, createPartnerInvoice)

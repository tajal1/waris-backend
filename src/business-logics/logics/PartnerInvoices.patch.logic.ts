/* eslint-disable */
import { Logic, Method, Registerer } from 'lib-logic-injection-interface'
import { Transaction } from 'sequelize'
import { TPartnerInvoice } from '../stubs/partnerinvoice.type'
import { TPartnerInvoiceOperationBill } from '../stubs/partnerinvoiceoperationbill.type'
import { throwError } from '../../private-modules/error/customErrorThrow.service'
import { sendAnnotatedMessage } from '../functionals/sendAnnotatedMessage'
import { PROJ_CONFIG } from '../../config/project.config'
import { IRC } from 'lib-irc'

const updatePartnerInvoice: Logic<any> = async (req: any, Model: any) => {
    const data = { ...req?.body, ...req?.params }
    const transaction: Transaction = await Model.sequelize.transaction()

    try {
        const partnerInvoice: TPartnerInvoice | null = await Model.getModelById(data.id)

        if (!partnerInvoice) {
            throwError('partnerInvoice not found', '404')
        }
        if (data.logicState == 'fix') {
            if (partnerInvoice && partnerInvoice.reviewStatus == 'ok') {
                return Promise.reject({ message: 'this invoice is already approved' })
            }
            if (data?.reviewStatus != null) {
                data.isDraft = false
            }
            let updatedPartnerInvoice
            if (partnerInvoice && (partnerInvoice.isDraft == true || partnerInvoice.reviewStatus == 'ng')) {
                let updatePartnerInvoiceBody = data
                updatedPartnerInvoice = Model.updateModel(partnerInvoice, updatePartnerInvoiceBody, null)
            }
            return updatedPartnerInvoice
        } else if (data.logicState == 'message') {
            // logic for messsage sending
            let updatePartnerInvoiceBody = {
                isDraft: false,
                reviewStatus: 'unconfirmed'
            }
            let updatePartnerInvoice = await Model.updateModel(partnerInvoice, updatePartnerInvoiceBody, transaction)

            const rPartnerInvoiceOperationBills = IRC.instance.getResource('PartnerInvoiceOperationBills')
            const partnerInvoiceOperationBills: { count: number; rows: TPartnerInvoiceOperationBill[] } =
                await rPartnerInvoiceOperationBills?.get(
                    { query: { query: JSON.stringify({ partnerInvoiceId: updatePartnerInvoice.id }) } },
                    true
                )
            let operationBillIds: number[] = []
            if (partnerInvoiceOperationBills.rows.length) {
                partnerInvoiceOperationBills.rows.forEach(item => {
                    operationBillIds.push(item.operationBillId)
                })
            }

            let AnnotatedMessage = await sendAnnotatedMessage({
                withTemplate: PROJ_CONFIG.TAG_PARTNER_INVOICE,
                annotationData: {
                    invoiceInfo: `invoice no : ${updatePartnerInvoice.id}`,
                    //billInfos: `${data.billinfos.join(',')}`
                    billInfos: `${operationBillIds.join(',')}`
                },
                forAgency: data.agencyId,
                group: data.group,
                isAnnotations: data.isAnnotations,
                ownerId: data.ownerId,
                threadUsers: data.threadUsers,
                customMessageBody: data.customMessageBody ?? 'custom invoice message body',
                transaction
            })

            return { message: `invoice no ${updatePartnerInvoice.id}  sent successfully` }
        }
    } catch (error) {
        console.log(error)
        await transaction.rollback()
        return Promise.reject(error)
    }
}

Registerer.instance.register('PartnerInvoice', Method.patch, updatePartnerInvoice)

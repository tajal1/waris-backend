/* eslint-disable */
import { Logic, Method, Registerer } from 'lib-logic-injection-interface'
import { Transaction } from 'sequelize'
import { TPartnerInvoice } from '../stubs/partnerinvoice.type'
import { TPartnerInvoiceOperationBill } from '../stubs/partnerinvoiceoperationbill.type'
import { throwError } from '../../private-modules/error/customErrorThrow.service'
import { sendAnnotatedMessage } from '../functionals/sendAnnotatedMessage'
import { PROJ_CONFIG } from '../../config/project.config'
import { IRC } from 'lib-irc'

const logic: Logic<any> = async (req: any, Model: any) => {
    const data = { ...req?.body, ...req?.params }
    const transaction: Transaction = await Model.sequelize.transaction()

    try {
        const canSendMessage = data.agencyId && data.group && data.ownerId && data.threadUsers
        const partnerInvoice: TPartnerInvoice | null = await Model.getModelById(data.id)

        if (!partnerInvoice) {
            throwError('partnerInvoice not found', '404')
        }

        if (canSendMessage) {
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
            if (!partnerInvoiceOperationBills.count) throw new Error('partnerInvoiceOperationBills not exist.')
            let operationBillIds: number[] = []
            if (partnerInvoiceOperationBills.rows.length) {
                partnerInvoiceOperationBills.rows.forEach(item => {
                    operationBillIds.push(item.operationBillId)
                })
            }
            await sendAnnotatedMessage({
                templateTag: PROJ_CONFIG.TEMPLATE.TAG.PARTNER_INVOICE,
                annotationData: {
                    invoiceInfo: `invoice no : ${updatePartnerInvoice.id}`,
                    billInfos: `${operationBillIds.join(',')}`
                },
                agencyId: data.agencyId,
                group: data.group,
                ownerId: data.ownerId,
                threadUsers: data.threadUsers,
                transaction,
                customMessageBody: data.customMessageBody
            })
            await transaction.commit()
            return { message: `invoice no ${updatePartnerInvoice.id}  sent successfully` }
        } else {
            if (partnerInvoice && partnerInvoice.reviewStatus == 'ok') {
                throw new Error('this invoice is already approved')
            }
            if (data?.reviewStatus != null) {
                data.isDraft = false
            }
            let updatedPartnerInvoice: any = {}

            if (partnerInvoice && (partnerInvoice.isDraft || partnerInvoice.reviewStatus == 'ng')) {
                console.log('helllowww accessing')
                updatedPartnerInvoice = await Model.updateModel(partnerInvoice, data, null)
            } else {
                partnerInvoice?.reviewStatus == 'ok'
                    ? (updatedPartnerInvoice['message'] = `can't update this invoice is already approved`)
                    : (updatedPartnerInvoice['message'] = `can't update this invoice is unconfirmed`)
            }
            // await transaction.commit()
            return updatedPartnerInvoice
        }
    } catch (error) {
        console.log(error)
        await transaction.rollback()
        return error
    }
}

Registerer.instance.register('PartnerInvoice', Method.patch, logic)

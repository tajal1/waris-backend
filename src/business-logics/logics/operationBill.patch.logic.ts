import { Logic, Method, Registerer } from 'lib-logic-injection-interface'
import { TOperationBill } from '../stubs/operationbill.type'
import { throwError } from '../../private-modules/error/customErrorThrow.service'
import { ERROR_CONSTANTS } from '../../private-modules/error/error.constants'
import { sendAnnotatedMessage } from '../functionals/sendAnnotatedMessage'
import { PROJ_CONFIG } from '../../config/project.config'
import { Transaction } from 'sequelize'

enum REVIEW_STATUS {
    DEFAULT = 'unconfirmed',
    OK = 'ok',
    NEGOTIATION = 'ng'
}

const updateOperationBill: Logic<any> = async (req: any, Model: any) => {
    const data = { ...req?.body, ...req?.params }
    const transaction: Transaction = await Model.sequelize.transaction()
    try {
        const resOperationBill: TOperationBill = await Model.getModelById(req?.params?.id)
        const { isDraft, reviewStatus } = resOperationBill

        if (reviewStatus === REVIEW_STATUS.OK) {
            throwError(ERROR_CONSTANTS.NOT_EDITABLE.MESSAGE, ERROR_CONSTANTS.NOT_EDITABLE.CODE)
        }

        if (reviewStatus !== null || data.reviewStatus !== null) {
            data.isDraft = false
        }

        let operationBill
        if (isDraft || reviewStatus === REVIEW_STATUS.DEFAULT || reviewStatus === REVIEW_STATUS.NEGOTIATION) {
            operationBill = await Model.updateModel(resOperationBill, data)
        } else {
            throwError(ERROR_CONSTANTS.NOT_EDITABLE.MESSAGE, ERROR_CONSTANTS.NOT_EDITABLE.CODE)
        }

        if (data.agencyId && data.group && data.ownerId && data.threadUsers) {
            await sendAnnotatedMessage({
                templateTag: PROJ_CONFIG.TEMPLATE.TAG.OPERATION_BILL_UPDATE,
                annotationData: {
                    operationBillId: `operationBill no : ${operationBill.id}`,
                    operationBill: operationBill
                },
                agencyId: data.agencyId,
                group: data.group,
                ownerId: data.ownerId,
                threadUsers: data.threadUsers,
                customMessageBody: data?.customMessageBody,
                transaction
            })
        }
        await transaction.commit()
        return operationBill
    } catch (error) {
        console.log(error)
        await transaction.rollback()
        return Promise.reject(error)
    }
}

Registerer.instance.register('OperationBill', Method.patch, updateOperationBill)

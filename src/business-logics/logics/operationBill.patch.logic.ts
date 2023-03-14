import { Logic, Method, Registerer } from 'lib-logic-injection-interface'
import { TOperationBill } from '../stubs/operationbill.type'
import { throwError } from '../../private-modules/error/customErrorThrow.service'
import { ERROR_CONSTANTS } from '../../private-modules/error/error.constants'

enum REVIEW_STATUS {
    DEFAULT = 'unconfirmed',
    OK = 'ok',
    NEGOTIATION = 'ng'
}

const updateOperationBill: Logic<any> = async (req: any, Model: any) => {
    const data = req?.body

    try {
        const resOperationBill: TOperationBill = await Model.getModelById(req?.params?.id)
        const { isDraft, reviewStatus } = resOperationBill

        if (reviewStatus === REVIEW_STATUS.OK) {
            throwError(ERROR_CONSTANTS.NOT_EDITABLE.MESSAGE, ERROR_CONSTANTS.NOT_EDITABLE.CODE)
        }

        if (reviewStatus !== null) {
            data.isDraft = false
        }

        let operationBill
        if (isDraft || reviewStatus === REVIEW_STATUS.DEFAULT || reviewStatus === REVIEW_STATUS.NEGOTIATION) {
            operationBill = await Model.updateModel(resOperationBill, data)
        } else {
            throwError(ERROR_CONSTANTS.NOT_EDITABLE.MESSAGE, ERROR_CONSTANTS.NOT_EDITABLE.CODE)
        }

        return operationBill
    } catch (error) {
        return Promise.reject(error)
    }
}

Registerer.instance.register('OperationBill', Method.patch, updateOperationBill)

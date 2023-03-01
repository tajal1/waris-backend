import { Logic, Registerer, Method } from 'lib-logic-injection-interface';
import { TOperationBill } from '../stubs/operationbill.type';

const deleteOperationBill: Logic<any> = async (req: any, Model: any) => {
    const { OperationBillingId } = req.params;

    try {
        const operationbill: TOperationBill = await Model.getModelById(OperationBillingId);
        const { reviewStatus, isDraft } = operationbill;
        if (reviewStatus === null && isDraft) {
            const deleteMessage: TOperationBill = await Model.deleteModel({ id: OperationBillingId });
            return { deleteMessage };
        } else {
            throw new Error('This Operation Bill is not deletable');
        }
    } catch (error) {
        return Promise.reject(error);
    }
};

Registerer.instance.register('OperationBill', Method.del, deleteOperationBill);

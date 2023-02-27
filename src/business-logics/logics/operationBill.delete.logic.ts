import { Logic, Registerer, Method } from 'lib-logic-injection-interface';
import { TOperationBill } from '../stubs/operationbill.type';

const deleteOperationBill: Logic<any> = async (req: any, Model: any) => {
    const { id } = req.params;

    try {
        const operationBill: TOperationBill = await Model.getModelById(id);
        const { reviewStatus } = operationBill;

        if (reviewStatus === null) {
            return Model.deleteModel({ id });
        } else {
            throw new Error('This Operation Bill is not deletable');
        }
    } catch (error) {
        return Promise.reject(error);
    }
};

Registerer.instance.register('OperationBill', Method.del, deleteOperationBill);

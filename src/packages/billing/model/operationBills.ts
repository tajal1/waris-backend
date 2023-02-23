const db = require('../db/models');
const billingQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class OperationBills implements IResComm {
    async createOperationBill(req: any) {
        let res: any = await Invoker.instance.invoke('OperationBill', Method.post, req, db.OperationBill);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.OperationBill.createModel(data);
        }
        return res;
    }

    async updateOperationBill(req: any) {
        let res: any = await Invoker.instance.invoke('OperationBill', Method.put, req, db.OperationBill);
        if (!res) {
            const model = await this.getOperationBill(req);
            if (model === null) return Promise.resolve(null);
            res = await db.OperationBill.updateModel(model, req.body);
        }
        return res;
    }

    async patchOperationBill(req: any) {
        let res: any = await Invoker.instance.invoke('OperationBill', Method.patch, req, db.OperationBill);
        if (!res) {
            const model = await this.getOperationBill(req);
            if (model === null) return Promise.resolve(null);
            res = await db.OperationBill.updateModel(model, req.body);
        }
        return res;
    }

    async getOperationBills(req: any) {
        const query = await billingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('OperationBill', Method.gets, query, db.OperationBill);
        if (!res) res = await db.OperationBill.getModelCollection(query);
        return res;
    }

    async getOperationBill(req: any) {
        const query = await billingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('OperationBill', Method.get, query, db.OperationBill);
        if (!res) res = await db.OperationBill.getModelById(req?.params?.id, 'include' in query ? query.include : null);
        return res;
    }

    async deleteOperationBill(req: any) {
        let res: any = await Invoker.instance.invoke('OperationBill', Method.del, req, db.OperationBill);
        if (!res) res = await db.OperationBill.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await billingQueryParser.parse(query);
        return isCollection
            ? db.OperationBill.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.OperationBill.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.OperationBill.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.OperationBill.getModelById(query?.params?.id, 'include' in query ? query.include : null);
        return validationLogic(res);
    }

    transact<T>(method: string, query: any, transaction: T, data?: any): any {
        enum AllowedMethods {
            post = 'POST',
            put = 'PUT',
            patch = 'PATCH',
            delete = 'DELETE'
        }

        switch (method) {
            case AllowedMethods.post:
                return db.OperationBill.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.OperationBill.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.OperationBill.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

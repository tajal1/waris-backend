const db = require('../db/models');
const billingQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class OperationBillItems implements IResComm {
    async createOperationBillItem(req: any) {
        let res: any = await Invoker.instance.invoke('OperationBillItem', Method.post, req, db.OperationBillItem);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.OperationBillItem.createModel(data);
        }
        return res;
    }

    async updateOperationBillItem(req: any) {
        let res: any = await Invoker.instance.invoke('OperationBillItem', Method.put, req, db.OperationBillItem);
        if (!res) {
            const model = await this.getOperationBillItem(req);
            if (model === null) return Promise.resolve(null);
            res = await db.OperationBillItem.updateModel(model, req.body);
        }
        return res;
    }

    async patchOperationBillItem(req: any) {
        let res: any = await Invoker.instance.invoke('OperationBillItem', Method.patch, req, db.OperationBillItem);
        if (!res) {
            const model = await this.getOperationBillItem(req);
            if (model === null) return Promise.resolve(null);
            res = await db.OperationBillItem.updateModel(model, req.body);
        }
        return res;
    }

    async getOperationBillItems(req: any) {
        const query = await billingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('OperationBillItem', Method.gets, query, db.OperationBillItem);
        if (!res) res = await db.OperationBillItem.getModelCollection(query);
        return res;
    }

    async getOperationBillItem(req: any) {
        const query = await billingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('OperationBillItem', Method.get, query, db.OperationBillItem);
        if (!res) res = await db.OperationBillItem.getModel(query);
        return res;
    }

    async deleteOperationBillItem(req: any) {
        let res: any = await Invoker.instance.invoke('OperationBillItem', Method.del, req, db.OperationBillItem);
        if (!res) res = await db.OperationBillItem.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await billingQueryParser.parse(query);
        return isCollection
            ? db.OperationBillItem.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.OperationBillItem.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.OperationBillItem.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.OperationBillItem.getModelById(
            query?.params?.id,
            'include' in query ? query.include : null
        );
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
                return db.OperationBillItem.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.OperationBillItem.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.OperationBillItem.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

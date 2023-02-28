const db = require('../db/models');
const billingQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class PurchaseOrders implements IResComm {
    async createPurchaseOrder(req: any) {
        let res: any = await Invoker.instance.invoke('PurchaseOrder', Method.post, req, db.PurchaseOrder);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.PurchaseOrder.createModel(data);
        }
        return res;
    }

    async updatePurchaseOrder(req: any) {
        let res: any = await Invoker.instance.invoke('PurchaseOrder', Method.put, req, db.PurchaseOrder);
        if (!res) {
            const model = await this.getPurchaseOrder(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PurchaseOrder.updateModel(model, req.body);
        }
        return res;
    }

    async patchPurchaseOrder(req: any) {
        let res: any = await Invoker.instance.invoke('PurchaseOrder', Method.patch, req, db.PurchaseOrder);
        if (!res) {
            const model = await this.getPurchaseOrder(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PurchaseOrder.updateModel(model, req.body);
        }
        return res;
    }

    async getPurchaseOrders(req: any) {
        const query = await billingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('PurchaseOrder', Method.gets, query, db.PurchaseOrder);
        if (!res) res = await db.PurchaseOrder.getModelCollection(query);
        return res;
    }

    async getPurchaseOrder(req: any) {
        const query = await billingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('PurchaseOrder', Method.get, query, db.PurchaseOrder);
        if (!res) res = await db.PurchaseOrder.getModelById(req?.params?.id, 'include' in query ? query.include : null);
        return res;
    }

    async deletePurchaseOrder(req: any) {
        let res: any = await Invoker.instance.invoke('PurchaseOrder', Method.del, req, db.PurchaseOrder);
        if (!res) res = await db.PurchaseOrder.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await billingQueryParser.parse(query);
        return isCollection
            ? db.PurchaseOrder.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.PurchaseOrder.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.PurchaseOrder.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.PurchaseOrder.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.PurchaseOrder.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.PurchaseOrder.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.PurchaseOrder.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

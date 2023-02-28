const db = require('../db/models');
const billingQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class PurchaseOrderItems implements IResComm {
    async createPurchaseOrderItem(req: any) {
        let res: any = await Invoker.instance.invoke('PurchaseOrderItem', Method.post, req, db.PurchaseOrderItem);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.PurchaseOrderItem.createModel(data);
        }
        return res;
    }

    async updatePurchaseOrderItem(req: any) {
        let res: any = await Invoker.instance.invoke('PurchaseOrderItem', Method.put, req, db.PurchaseOrderItem);
        if (!res) {
            const model = await this.getPurchaseOrderItem(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PurchaseOrderItem.updateModel(model, req.body);
        }
        return res;
    }

    async patchPurchaseOrderItem(req: any) {
        let res: any = await Invoker.instance.invoke('PurchaseOrderItem', Method.patch, req, db.PurchaseOrderItem);
        if (!res) {
            const model = await this.getPurchaseOrderItem(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PurchaseOrderItem.updateModel(model, req.body);
        }
        return res;
    }

    async getPurchaseOrderItems(req: any) {
        const query = await billingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('PurchaseOrderItem', Method.gets, query, db.PurchaseOrderItem);
        if (!res) res = await db.PurchaseOrderItem.getModelCollection(query);
        return res;
    }

    async getPurchaseOrderItem(req: any) {
        const query = await billingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('PurchaseOrderItem', Method.get, query, db.PurchaseOrderItem);
        if (!res) res = await db.PurchaseOrderItem.getModel(query);
        return res;
    }

    async deletePurchaseOrderItem(req: any) {
        let res: any = await Invoker.instance.invoke('PurchaseOrderItem', Method.del, req, db.PurchaseOrderItem);
        if (!res) res = await db.PurchaseOrderItem.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await billingQueryParser.parse(query);
        return isCollection
            ? db.PurchaseOrderItem.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.PurchaseOrderItem.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.PurchaseOrderItem.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.PurchaseOrderItem.getModelById(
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
                return db.PurchaseOrderItem.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.PurchaseOrderItem.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.PurchaseOrderItem.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

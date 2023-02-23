const db = require('../db/models');
const billingQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class QuotationItems implements IResComm {
    async createQuotationItem(req: any) {
        let res: any = await Invoker.instance.invoke('QuotationItem', Method.post, req, db.QuotationItem);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.QuotationItem.createModel(data);
        }
        return res;
    }

    async updateQuotationItem(req: any) {
        let res: any = await Invoker.instance.invoke('QuotationItem', Method.put, req, db.QuotationItem);
        if (!res) {
            const model = await this.getQuotationItem(req);
            if (model === null) return Promise.resolve(null);
            res = await db.QuotationItem.updateModel(model, req.body);
        }
        return res;
    }

    async patchQuotationItem(req: any) {
        let res: any = await Invoker.instance.invoke('QuotationItem', Method.patch, req, db.QuotationItem);
        if (!res) {
            const model = await this.getQuotationItem(req);
            if (model === null) return Promise.resolve(null);
            res = await db.QuotationItem.updateModel(model, req.body);
        }
        return res;
    }

    async getQuotationItems(req: any) {
        const query = await billingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('QuotationItem', Method.gets, query, db.QuotationItem);
        if (!res) res = await db.QuotationItem.getModelCollection(query);
        return res;
    }

    async getQuotationItem(req: any) {
        const query = await billingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('QuotationItem', Method.get, query, db.QuotationItem);
        if (!res) res = await db.QuotationItem.getModel(query);
        return res;
    }

    async deleteQuotationItem(req: any) {
        let res: any = await Invoker.instance.invoke('QuotationItem', Method.del, req, db.QuotationItem);
        if (!res) res = await db.QuotationItem.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await billingQueryParser.parse(query);
        return isCollection
            ? db.QuotationItem.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.QuotationItem.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.QuotationItem.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.QuotationItem.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.QuotationItem.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.QuotationItem.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.QuotationItem.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

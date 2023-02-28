const db = require('../db/models');
const billingQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class QuotationPartners implements IResComm {
    async createQuotationPartner(req: any) {
        let res: any = await Invoker.instance.invoke('QuotationPartner', Method.post, req, db.QuotationPartner);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.QuotationPartner.createModel(data);
        }
        return res;
    }

    async updateQuotationPartner(req: any) {
        let res: any = await Invoker.instance.invoke('QuotationPartner', Method.put, req, db.QuotationPartner);
        if (!res) {
            const model = await this.getQuotationPartner(req);
            if (model === null) return Promise.resolve(null);
            res = await db.QuotationPartner.updateModel(model, req.body);
        }
        return res;
    }

    async patchQuotationPartner(req: any) {
        let res: any = await Invoker.instance.invoke('QuotationPartner', Method.patch, req, db.QuotationPartner);
        if (!res) {
            const model = await this.getQuotationPartner(req);
            if (model === null) return Promise.resolve(null);
            res = await db.QuotationPartner.updateModel(model, req.body);
        }
        return res;
    }

    async getQuotationPartners(req: any) {
        const query = await billingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('QuotationPartner', Method.gets, query, db.QuotationPartner);
        if (!res) res = await db.QuotationPartner.getModelCollection(query);
        return res;
    }

    async getQuotationPartner(req: any) {
        const query = await billingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('QuotationPartner', Method.get, query, db.QuotationPartner);
        if (!res) res = await db.QuotationPartner.getModel(query);
        return res;
    }

    async deleteQuotationPartner(req: any) {
        let res: any = await Invoker.instance.invoke('QuotationPartner', Method.del, req, db.QuotationPartner);
        if (!res) res = await db.QuotationPartner.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await billingQueryParser.parse(query);
        return isCollection
            ? db.QuotationPartner.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.QuotationPartner.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.QuotationPartner.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.QuotationPartner.getModelById(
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
                return db.QuotationPartner.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.QuotationPartner.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.QuotationPartner.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

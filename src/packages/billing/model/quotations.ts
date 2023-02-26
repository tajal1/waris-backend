const db = require('../db/models');
const billingQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class Quotations implements IResComm {
    async createQuotation(req: any) {
        let res: any = await Invoker.instance.invoke('Quotation', Method.post, req, db.Quotation);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.Quotation.createModel(data);
        }
        return res;
    }

    async updateQuotation(req: any) {
        let res: any = await Invoker.instance.invoke('Quotation', Method.put, req, db.Quotation);
        if (!res) {
            const model = await this.getQuotation(req);
            if (model === null) return Promise.resolve(null);
            res = await db.Quotation.updateModel(model, req.body);
        }
        return res;
    }

    async patchQuotation(req: any) {
        let res: any = await Invoker.instance.invoke('Quotation', Method.patch, req, db.Quotation);
        if (!res) {
            const model = await this.getQuotation(req);
            if (model === null) return Promise.resolve(null);
            res = await db.Quotation.updateModel(model, req.body);
        }
        return res;
    }

    async getQuotations(req: any) {
        const query = await billingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('Quotation', Method.gets, query, db.Quotation);
        if (!res) res = await db.Quotation.getModelCollection(query);
        return res;
    }

    async getQuotation(req: any) {
        const query = await billingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('Quotation', Method.get, query, db.Quotation);
        if (!res) res = await db.Quotation.getModelById(req?.params?.id, 'include' in query ? query.include : null);
        return res;
    }

    async deleteQuotation(req: any) {
        let res: any = await Invoker.instance.invoke('Quotation', Method.del, req, db.Quotation);
        if (!res) res = await db.Quotation.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await billingQueryParser.parse(query);
        return isCollection
            ? db.Quotation.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.Quotation.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.Quotation.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.Quotation.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.Quotation.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.Quotation.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.Quotation.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

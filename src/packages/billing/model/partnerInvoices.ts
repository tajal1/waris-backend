const db = require('../db/models');
const billingQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class PartnerInvoices implements IResComm {
    async createPartnerInvoice(req: any) {
        let res: any = await Invoker.instance.invoke('PartnerInvoice', Method.post, req, db.PartnerInvoice);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.PartnerInvoice.createModel(data);
        }
        return res;
    }

    async updatePartnerInvoice(req: any) {
        let res: any = await Invoker.instance.invoke('PartnerInvoice', Method.put, req, db.PartnerInvoice);
        if (!res) {
            const model = await this.getPartnerInvoice(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PartnerInvoice.updateModel(model, req.body);
        }
        return res;
    }

    async patchPartnerInvoice(req: any) {
        let res: any = await Invoker.instance.invoke('PartnerInvoice', Method.patch, req, db.PartnerInvoice);
        if (!res) {
            const model = await this.getPartnerInvoice(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PartnerInvoice.updateModel(model, req.body);
        }
        return res;
    }

    async getPartnerInvoices(req: any) {
        const query = await billingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('PartnerInvoice', Method.gets, query, db.PartnerInvoice);
        if (!res) res = await db.PartnerInvoice.getModelCollection(query);
        return res;
    }

    async getPartnerInvoice(req: any) {
        const query = await billingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('PartnerInvoice', Method.get, query, db.PartnerInvoice);
        if (!res)
            res = await db.PartnerInvoice.getModelById(req?.params?.id, 'include' in query ? query.include : null);
        return res;
    }

    async deletePartnerInvoice(req: any) {
        let res: any = await Invoker.instance.invoke('PartnerInvoice', Method.del, req, db.PartnerInvoice);
        if (!res) res = await db.PartnerInvoice.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await billingQueryParser.parse(query);
        return isCollection
            ? db.PartnerInvoice.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.PartnerInvoice.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.PartnerInvoice.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.PartnerInvoice.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.PartnerInvoice.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.PartnerInvoice.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.PartnerInvoice.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

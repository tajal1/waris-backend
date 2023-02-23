const db = require('../db/models');
const billingQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class SaleBills implements IResComm {
    async createSaleBill(req: any) {
        let res: any = await Invoker.instance.invoke('SaleBill', Method.post, req, db.SaleBill);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.SaleBill.createModel(data);
        }
        return res;
    }

    async updateSaleBill(req: any) {
        let res: any = await Invoker.instance.invoke('SaleBill', Method.put, req, db.SaleBill);
        if (!res) {
            const model = await this.getSaleBill(req);
            if (model === null) return Promise.resolve(null);
            res = await db.SaleBill.updateModel(model, req.body);
        }
        return res;
    }

    async patchSaleBill(req: any) {
        let res: any = await Invoker.instance.invoke('SaleBill', Method.patch, req, db.SaleBill);
        if (!res) {
            const model = await this.getSaleBill(req);
            if (model === null) return Promise.resolve(null);
            res = await db.SaleBill.updateModel(model, req.body);
        }
        return res;
    }

    async getSaleBills(req: any) {
        const query = await billingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('SaleBill', Method.gets, query, db.SaleBill);
        if (!res) res = await db.SaleBill.getModelCollection(query);
        return res;
    }

    async getSaleBill(req: any) {
        const query = await billingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('SaleBill', Method.get, query, db.SaleBill);
        if (!res) res = await db.SaleBill.getModelById(req?.params?.id, 'include' in query ? query.include : null);
        return res;
    }

    async deleteSaleBill(req: any) {
        let res: any = await Invoker.instance.invoke('SaleBill', Method.del, req, db.SaleBill);
        if (!res) res = await db.SaleBill.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await billingQueryParser.parse(query);
        return isCollection
            ? db.SaleBill.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.SaleBill.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.SaleBill.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.SaleBill.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.SaleBill.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.SaleBill.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.SaleBill.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

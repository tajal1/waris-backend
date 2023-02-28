const db = require('../db/models');
const billingQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class SaleBillMonths implements IResComm {
    async createSaleBillMonth(req: any) {
        let res: any = await Invoker.instance.invoke('SaleBillMonth', Method.post, req, db.SaleBillMonth);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.SaleBillMonth.createModel(data);
        }
        return res;
    }

    async updateSaleBillMonth(req: any) {
        let res: any = await Invoker.instance.invoke('SaleBillMonth', Method.put, req, db.SaleBillMonth);
        if (!res) {
            const model = await this.getSaleBillMonth(req);
            if (model === null) return Promise.resolve(null);
            res = await db.SaleBillMonth.updateModel(model, req.body);
        }
        return res;
    }

    async patchSaleBillMonth(req: any) {
        let res: any = await Invoker.instance.invoke('SaleBillMonth', Method.patch, req, db.SaleBillMonth);
        if (!res) {
            const model = await this.getSaleBillMonth(req);
            if (model === null) return Promise.resolve(null);
            res = await db.SaleBillMonth.updateModel(model, req.body);
        }
        return res;
    }

    async getSaleBillMonths(req: any) {
        const query = await billingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('SaleBillMonth', Method.gets, query, db.SaleBillMonth);
        if (!res) res = await db.SaleBillMonth.getModelCollection(query);
        return res;
    }

    async getSaleBillMonth(req: any) {
        const query = await billingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('SaleBillMonth', Method.get, query, db.SaleBillMonth);
        if (!res) res = await db.SaleBillMonth.getModel(query);
        return res;
    }

    async deleteSaleBillMonth(req: any) {
        let res: any = await Invoker.instance.invoke('SaleBillMonth', Method.del, req, db.SaleBillMonth);
        if (!res) res = await db.SaleBillMonth.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await billingQueryParser.parse(query);
        return isCollection
            ? db.SaleBillMonth.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.SaleBillMonth.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.SaleBillMonth.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.SaleBillMonth.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.SaleBillMonth.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.SaleBillMonth.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.SaleBillMonth.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

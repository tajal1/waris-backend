const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class AgencyHolidays implements IResComm {
    async createAgencyHoliday(req: any) {
        let res: any = await Invoker.instance.invoke('AgencyHoliday', Method.post, req, db.AgencyHoliday);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.AgencyHoliday.createModel(data);
        }
        return res;
    }

    async updateAgencyHoliday(req: any) {
        let res: any = await Invoker.instance.invoke('AgencyHoliday', Method.put, req, db.AgencyHoliday);
        if (!res) {
            const model = await this.getAgencyHoliday(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgencyHoliday.updateModel(model, req.body);
        }
        return res;
    }

    async patchAgencyHoliday(req: any) {
        let res: any = await Invoker.instance.invoke('AgencyHoliday', Method.patch, req, db.AgencyHoliday);
        if (!res) {
            const model = await this.getAgencyHoliday(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgencyHoliday.updateModel(model, req.body);
        }
        return res;
    }

    async getAgencyHolidays(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('AgencyHoliday', Method.gets, query, db.AgencyHoliday);
        if (!res) res = await db.AgencyHoliday.getModelCollection(query);
        return res;
    }

    async getAgencyHoliday(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('AgencyHoliday', Method.get, query, db.AgencyHoliday);
        if (!res) res = await db.AgencyHoliday.getModel(query);
        return res;
    }

    async deleteAgencyHoliday(req: any) {
        let res: any = await Invoker.instance.invoke('AgencyHoliday', Method.del, req, db.AgencyHoliday);
        if (!res) res = await db.AgencyHoliday.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.AgencyHoliday.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.AgencyHoliday.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.AgencyHoliday.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.AgencyHoliday.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.AgencyHoliday.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.AgencyHoliday.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.AgencyHoliday.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

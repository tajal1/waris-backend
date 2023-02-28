const db = require('../db/models');
const changelogQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class AgencyChangeLogs implements IResComm {
    async createAgencyChangeLog(req: any) {
        let res: any = await Invoker.instance.invoke('AgencyChangeLog', Method.post, req, db.AgencyChangeLog);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.AgencyChangeLog.createModel(data);
        }
        return res;
    }

    async updateAgencyChangeLog(req: any) {
        let res: any = await Invoker.instance.invoke('AgencyChangeLog', Method.put, req, db.AgencyChangeLog);
        if (!res) {
            const model = await this.getAgencyChangeLog(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgencyChangeLog.updateModel(model, req.body);
        }
        return res;
    }

    async patchAgencyChangeLog(req: any) {
        let res: any = await Invoker.instance.invoke('AgencyChangeLog', Method.patch, req, db.AgencyChangeLog);
        if (!res) {
            const model = await this.getAgencyChangeLog(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgencyChangeLog.updateModel(model, req.body);
        }
        return res;
    }

    async getAgencyChangeLogs(req: any) {
        const query = await changelogQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('AgencyChangeLog', Method.gets, query, db.AgencyChangeLog);
        if (!res) res = await db.AgencyChangeLog.getModelCollection(query);
        return res;
    }

    async getAgencyChangeLog(req: any) {
        const query = await changelogQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('AgencyChangeLog', Method.get, query, db.AgencyChangeLog);
        if (!res)
            res = await db.AgencyChangeLog.getModelById(req?.params?.id, 'include' in query ? query.include : null);
        return res;
    }

    async deleteAgencyChangeLog(req: any) {
        let res: any = await Invoker.instance.invoke('AgencyChangeLog', Method.del, req, db.AgencyChangeLog);
        if (!res) res = await db.AgencyChangeLog.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await changelogQueryParser.parse(query);
        return isCollection
            ? db.AgencyChangeLog.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.AgencyChangeLog.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.AgencyChangeLog.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.AgencyChangeLog.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.AgencyChangeLog.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.AgencyChangeLog.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.AgencyChangeLog.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

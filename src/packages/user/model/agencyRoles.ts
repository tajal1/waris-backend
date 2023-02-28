const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class AgencyRoles implements IResComm {
    async createAgencyRole(req: any) {
        let res: any = await Invoker.instance.invoke('AgencyRole', Method.post, req, db.AgencyRole);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.AgencyRole.createModel(data);
        }
        return res;
    }

    async updateAgencyRole(req: any) {
        let res: any = await Invoker.instance.invoke('AgencyRole', Method.put, req, db.AgencyRole);
        if (!res) {
            const model = await this.getAgencyRole(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgencyRole.updateModel(model, req.body);
        }
        return res;
    }

    async patchAgencyRole(req: any) {
        let res: any = await Invoker.instance.invoke('AgencyRole', Method.patch, req, db.AgencyRole);
        if (!res) {
            const model = await this.getAgencyRole(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgencyRole.updateModel(model, req.body);
        }
        return res;
    }

    async getAgencyRoles(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('AgencyRole', Method.gets, query, db.AgencyRole);
        if (!res) res = await db.AgencyRole.getModelCollection(query);
        return res;
    }

    async getAgencyRole(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('AgencyRole', Method.get, query, db.AgencyRole);
        if (!res) res = await db.AgencyRole.getModel(query);
        return res;
    }

    async deleteAgencyRole(req: any) {
        let res: any = await Invoker.instance.invoke('AgencyRole', Method.del, req, db.AgencyRole);
        if (!res) res = await db.AgencyRole.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.AgencyRole.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.AgencyRole.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.AgencyRole.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.AgencyRole.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.AgencyRole.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.AgencyRole.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.AgencyRole.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class AgencyClients implements IResComm {
    async createAgencyClient(req: any) {
        let res: any = await Invoker.instance.invoke('AgencyClient', Method.post, req, db.AgencyClient);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.AgencyClient.createModel(data);
        }
        return res;
    }

    async updateAgencyClient(req: any) {
        let res: any = await Invoker.instance.invoke('AgencyClient', Method.put, req, db.AgencyClient);
        if (!res) {
            const model = await this.getAgencyClient(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgencyClient.updateModel(model, req.body);
        }
        return res;
    }

    async patchAgencyClient(req: any) {
        let res: any = await Invoker.instance.invoke('AgencyClient', Method.patch, req, db.AgencyClient);
        if (!res) {
            const model = await this.getAgencyClient(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgencyClient.updateModel(model, req.body);
        }
        return res;
    }

    async getAgencyClients(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('AgencyClient', Method.gets, query, db.AgencyClient);
        if (!res) res = await db.AgencyClient.getModelCollection(query);
        return res;
    }

    async getAgencyClient(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('AgencyClient', Method.get, query, db.AgencyClient);
        if (!res) res = await db.AgencyClient.getModel(query);
        return res;
    }

    async deleteAgencyClient(req: any) {
        let res: any = await Invoker.instance.invoke('AgencyClient', Method.del, req, db.AgencyClient);
        if (!res) res = await db.AgencyClient.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.AgencyClient.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.AgencyClient.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.AgencyClient.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.AgencyClient.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.AgencyClient.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.AgencyClient.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.AgencyClient.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

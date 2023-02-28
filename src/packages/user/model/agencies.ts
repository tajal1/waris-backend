const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class Agencies implements IResComm {
    async createAgency(req: any) {
        let res: any = await Invoker.instance.invoke('Agency', Method.post, req, db.Agency);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.Agency.createModel(data);
        }
        return res;
    }

    async updateAgency(req: any) {
        let res: any = await Invoker.instance.invoke('Agency', Method.put, req, db.Agency);
        if (!res) {
            const model = await this.getAgency(req);
            if (model === null) return Promise.resolve(null);
            res = await db.Agency.updateModel(model, req.body);
        }
        return res;
    }

    async patchAgency(req: any) {
        let res: any = await Invoker.instance.invoke('Agency', Method.patch, req, db.Agency);
        if (!res) {
            const model = await this.getAgency(req);
            if (model === null) return Promise.resolve(null);
            res = await db.Agency.updateModel(model, req.body);
        }
        return res;
    }

    async getAgencies(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('Agency', Method.gets, query, db.Agency);
        if (!res) res = await db.Agency.getModelCollection(query);
        return res;
    }

    async getAgency(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('Agency', Method.get, query, db.Agency);
        if (!res) res = await db.Agency.getModelById(req?.params?.id, 'include' in query ? query.include : null);
        return res;
    }

    async deleteAgency(req: any) {
        let res: any = await Invoker.instance.invoke('Agency', Method.del, req, db.Agency);
        if (!res) res = await db.Agency.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.Agency.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.Agency.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.Agency.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.Agency.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.Agency.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.Agency.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.Agency.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

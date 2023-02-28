const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class Agents implements IResComm {
    async createAgent(req: any) {
        let res: any = await Invoker.instance.invoke('Agent', Method.post, req, db.Agent);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.Agent.createModel(data);
        }
        return res;
    }

    async updateAgent(req: any) {
        let res: any = await Invoker.instance.invoke('Agent', Method.put, req, db.Agent);
        if (!res) {
            const model = await this.getAgent(req);
            if (model === null) return Promise.resolve(null);
            res = await db.Agent.updateModel(model, req.body);
        }
        return res;
    }

    async patchAgent(req: any) {
        let res: any = await Invoker.instance.invoke('Agent', Method.patch, req, db.Agent);
        if (!res) {
            const model = await this.getAgent(req);
            if (model === null) return Promise.resolve(null);
            res = await db.Agent.updateModel(model, req.body);
        }
        return res;
    }

    async getAgents(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('Agent', Method.gets, query, db.Agent);
        if (!res) res = await db.Agent.getModelCollection(query);
        return res;
    }

    async getAgent(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('Agent', Method.get, query, db.Agent);
        if (!res) res = await db.Agent.getModelById(req?.params?.id, 'include' in query ? query.include : null);
        return res;
    }

    async deleteAgent(req: any) {
        let res: any = await Invoker.instance.invoke('Agent', Method.del, req, db.Agent);
        if (!res) res = await db.Agent.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.Agent.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.Agent.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.Agent.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.Agent.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.Agent.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.Agent.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.Agent.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class AgentAccounts implements IResComm {
    async createAgentAccount(req: any) {
        let res: any = await Invoker.instance.invoke('AgentAccount', Method.post, req, db.AgentAccount);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.AgentAccount.createModel(data);
        }
        return res;
    }

    async updateAgentAccount(req: any) {
        let res: any = await Invoker.instance.invoke('AgentAccount', Method.put, req, db.AgentAccount);
        if (!res) {
            const model = await this.getAgentAccount(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgentAccount.updateModel(model, req.body);
        }
        return res;
    }

    async patchAgentAccount(req: any) {
        let res: any = await Invoker.instance.invoke('AgentAccount', Method.patch, req, db.AgentAccount);
        if (!res) {
            const model = await this.getAgentAccount(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgentAccount.updateModel(model, req.body);
        }
        return res;
    }

    async getAgentAccounts(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('AgentAccount', Method.gets, query, db.AgentAccount);
        if (!res) res = await db.AgentAccount.getModelCollection(query);
        return res;
    }

    async getAgentAccount(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('AgentAccount', Method.get, query, db.AgentAccount);
        if (!res) res = await db.AgentAccount.getModel(query);
        return res;
    }

    async deleteAgentAccount(req: any) {
        let res: any = await Invoker.instance.invoke('AgentAccount', Method.del, req, db.AgentAccount);
        if (!res) res = await db.AgentAccount.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.AgentAccount.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.AgentAccount.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.AgentAccount.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.AgentAccount.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.AgentAccount.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.AgentAccount.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.AgentAccount.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class AgentAccountRoles implements IResComm {
    async createAgentAccountRole(req: any) {
        let res: any = await Invoker.instance.invoke('AgentAccountRole', Method.post, req, db.AgentAccountRole);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.AgentAccountRole.createModel(data);
        }
        return res;
    }

    async updateAgentAccountRole(req: any) {
        let res: any = await Invoker.instance.invoke('AgentAccountRole', Method.put, req, db.AgentAccountRole);
        if (!res) {
            const model = await this.getAgentAccountRole(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgentAccountRole.updateModel(model, req.body);
        }
        return res;
    }

    async patchAgentAccountRole(req: any) {
        let res: any = await Invoker.instance.invoke('AgentAccountRole', Method.patch, req, db.AgentAccountRole);
        if (!res) {
            const model = await this.getAgentAccountRole(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgentAccountRole.updateModel(model, req.body);
        }
        return res;
    }

    async getAgentAccountRoles(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('AgentAccountRole', Method.gets, query, db.AgentAccountRole);
        if (!res) res = await db.AgentAccountRole.getModelCollection(query);
        return res;
    }

    async getAgentAccountRole(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('AgentAccountRole', Method.get, query, db.AgentAccountRole);
        if (!res) res = await db.AgentAccountRole.getModel(query);
        return res;
    }

    async deleteAgentAccountRole(req: any) {
        let res: any = await Invoker.instance.invoke('AgentAccountRole', Method.del, req, db.AgentAccountRole);
        if (!res) res = await db.AgentAccountRole.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.AgentAccountRole.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.AgentAccountRole.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.AgentAccountRole.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.AgentAccountRole.getModelById(
            query?.params?.id,
            'include' in query ? query.include : null
        );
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
                return db.AgentAccountRole.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.AgentAccountRole.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.AgentAccountRole.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class AgentAccountProfiles implements IResComm {
    async createAgentAccountProfile(req: any) {
        let res: any = await Invoker.instance.invoke('AgentAccountProfile', Method.post, req, db.AgentAccountProfile);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.AgentAccountProfile.createModel(data);
        }
        return res;
    }

    async updateAgentAccountProfile(req: any) {
        let res: any = await Invoker.instance.invoke('AgentAccountProfile', Method.put, req, db.AgentAccountProfile);
        if (!res) {
            const model = await this.getAgentAccountProfile(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgentAccountProfile.updateModel(model, req.body);
        }
        return res;
    }

    async patchAgentAccountProfile(req: any) {
        let res: any = await Invoker.instance.invoke('AgentAccountProfile', Method.patch, req, db.AgentAccountProfile);
        if (!res) {
            const model = await this.getAgentAccountProfile(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgentAccountProfile.updateModel(model, req.body);
        }
        return res;
    }

    async getAgentAccountProfiles(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('AgentAccountProfile', Method.gets, query, db.AgentAccountProfile);
        if (!res) res = await db.AgentAccountProfile.getModelCollection(query);
        return res;
    }

    async getAgentAccountProfile(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('AgentAccountProfile', Method.get, query, db.AgentAccountProfile);
        if (!res) res = await db.AgentAccountProfile.getModel(query);
        return res;
    }

    async deleteAgentAccountProfile(req: any) {
        let res: any = await Invoker.instance.invoke('AgentAccountProfile', Method.del, req, db.AgentAccountProfile);
        if (!res) res = await db.AgentAccountProfile.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.AgentAccountProfile.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.AgentAccountProfile.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.AgentAccountProfile.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.AgentAccountProfile.getModelById(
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
                return db.AgentAccountProfile.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.AgentAccountProfile.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.AgentAccountProfile.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

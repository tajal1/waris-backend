const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class AgentAccountAgencies implements IResComm {
    async createAgentAccountAgency(req: any) {
        let res: any = await Invoker.instance.invoke('AgentAccountAgency', Method.post, req, db.AgentAccountAgency);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.AgentAccountAgency.createModel(data);
        }
        return res;
    }

    async updateAgentAccountAgency(req: any) {
        let res: any = await Invoker.instance.invoke('AgentAccountAgency', Method.put, req, db.AgentAccountAgency);
        if (!res) {
            const model = await this.getAgentAccountAgency(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgentAccountAgency.updateModel(model, req.body);
        }
        return res;
    }

    async patchAgentAccountAgency(req: any) {
        let res: any = await Invoker.instance.invoke('AgentAccountAgency', Method.patch, req, db.AgentAccountAgency);
        if (!res) {
            const model = await this.getAgentAccountAgency(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgentAccountAgency.updateModel(model, req.body);
        }
        return res;
    }

    async getAgentAccountAgencies(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('AgentAccountAgency', Method.gets, query, db.AgentAccountAgency);
        if (!res) res = await db.AgentAccountAgency.getModelCollection(query);
        return res;
    }

    async getAgentAccountAgency(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('AgentAccountAgency', Method.get, query, db.AgentAccountAgency);
        if (!res) res = await db.AgentAccountAgency.getModel(query);
        return res;
    }

    async deleteAgentAccountAgency(req: any) {
        let res: any = await Invoker.instance.invoke('AgentAccountAgency', Method.del, req, db.AgentAccountAgency);
        if (!res) res = await db.AgentAccountAgency.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.AgentAccountAgency.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.AgentAccountAgency.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.AgentAccountAgency.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.AgentAccountAgency.getModelById(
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
                return db.AgentAccountAgency.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.AgentAccountAgency.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.AgentAccountAgency.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

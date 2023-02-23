const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class AgentAccountProfileSharings implements IResComm {
    async createAgentAccountProfileSharing(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgentAccountProfileSharing',
            Method.post,
            req,
            db.AgentAccountProfileSharing
        );
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.AgentAccountProfileSharing.createModel(data);
        }
        return res;
    }

    async updateAgentAccountProfileSharing(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgentAccountProfileSharing',
            Method.put,
            req,
            db.AgentAccountProfileSharing
        );
        if (!res) {
            const model = await this.getAgentAccountProfileSharing(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgentAccountProfileSharing.updateModel(model, req.body);
        }
        return res;
    }

    async patchAgentAccountProfileSharing(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgentAccountProfileSharing',
            Method.patch,
            req,
            db.AgentAccountProfileSharing
        );
        if (!res) {
            const model = await this.getAgentAccountProfileSharing(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgentAccountProfileSharing.updateModel(model, req.body);
        }
        return res;
    }

    async getAgentAccountProfileSharings(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'AgentAccountProfileSharing',
            Method.gets,
            query,
            db.AgentAccountProfileSharing
        );
        if (!res) res = await db.AgentAccountProfileSharing.getModelCollection(query);
        return res;
    }

    async getAgentAccountProfileSharing(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'AgentAccountProfileSharing',
            Method.get,
            query,
            db.AgentAccountProfileSharing
        );
        if (!res) res = await db.AgentAccountProfileSharing.getModel(query);
        return res;
    }

    async deleteAgentAccountProfileSharing(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgentAccountProfileSharing',
            Method.del,
            req,
            db.AgentAccountProfileSharing
        );
        if (!res) res = await db.AgentAccountProfileSharing.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.AgentAccountProfileSharing.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.AgentAccountProfileSharing.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.AgentAccountProfileSharing.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.AgentAccountProfileSharing.getModelById(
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
                return db.AgentAccountProfileSharing.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.AgentAccountProfileSharing.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.AgentAccountProfileSharing.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

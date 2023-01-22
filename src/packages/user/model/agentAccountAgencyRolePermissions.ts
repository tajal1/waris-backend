const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class AgentAccountAgencyRolePermissions implements IResComm {
    async createAgentAccountAgencyRolePermission(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgentAccountAgencyRolePermission',
            Method.post,
            req,
            db.AgentAccountAgencyRolePermission
        );
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.AgentAccountAgencyRolePermission.createModel(data);
        }
        return res;
    }

    async updateAgentAccountAgencyRolePermission(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgentAccountAgencyRolePermission',
            Method.put,
            req,
            db.AgentAccountAgencyRolePermission
        );
        if (!res) {
            const model = await this.getAgentAccountAgencyRolePermission(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgentAccountAgencyRolePermission.updateModel(model, req.body);
        }
        return res;
    }

    async patchAgentAccountAgencyRolePermission(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgentAccountAgencyRolePermission',
            Method.patch,
            req,
            db.AgentAccountAgencyRolePermission
        );
        if (!res) {
            const model = await this.getAgentAccountAgencyRolePermission(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgentAccountAgencyRolePermission.updateModel(model, req.body);
        }
        return res;
    }

    async getAgentAccountAgencyRolePermissions(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'AgentAccountAgencyRolePermission',
            Method.gets,
            query,
            db.AgentAccountAgencyRolePermission
        );
        if (!res) res = await db.AgentAccountAgencyRolePermission.getModelCollection(query);
        return res;
    }

    async getAgentAccountAgencyRolePermission(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'AgentAccountAgencyRolePermission',
            Method.get,
            query,
            db.AgentAccountAgencyRolePermission
        );
        if (!res)
            res = await db.AgentAccountAgencyRolePermission.getModelById(
                req?.params?.id,
                'include' in query ? query.include : null
            );
        return res;
    }
    async deleteAgentAccountAgencyRolePermission(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgentAccountAgencyRolePermission',
            Method.del,
            req,
            db.AgentAccountAgencyRolePermission
        );
        if (!res) res = await db.AgentAccountAgencyRolePermission.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    get(query: any, isCollection: boolean = false) {
        return isCollection
            ? db.AgentAccountAgencyRolePermission.getModelCollection(query)
            : db.AgentAccountAgencyRolePermission.getModelById(
                  query?.params?.id,
                  'include' in query ? query.include : null
              );
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.AgentAccountAgencyRolePermission.getModelById(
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
                return db.AgentAccountAgencyRolePermission.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.AgentAccountAgencyRolePermission.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.AgentAccountAgencyRolePermission.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

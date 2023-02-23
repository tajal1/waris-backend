const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class RolePermissions implements IResComm {
    async createRolePermission(req: any) {
        let res: any = await Invoker.instance.invoke('RolePermission', Method.post, req, db.RolePermission);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.RolePermission.createModel(data);
        }
        return res;
    }

    async updateRolePermission(req: any) {
        let res: any = await Invoker.instance.invoke('RolePermission', Method.put, req, db.RolePermission);
        if (!res) {
            const model = await this.getRolePermission(req);
            if (model === null) return Promise.resolve(null);
            res = await db.RolePermission.updateModel(model, req.body);
        }
        return res;
    }

    async patchRolePermission(req: any) {
        let res: any = await Invoker.instance.invoke('RolePermission', Method.patch, req, db.RolePermission);
        if (!res) {
            const model = await this.getRolePermission(req);
            if (model === null) return Promise.resolve(null);
            res = await db.RolePermission.updateModel(model, req.body);
        }
        return res;
    }

    async getRolePermissions(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('RolePermission', Method.gets, query, db.RolePermission);
        if (!res) res = await db.RolePermission.getModelCollection(query);
        return res;
    }

    async getRolePermission(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('RolePermission', Method.get, query, db.RolePermission);
        if (!res) res = await db.RolePermission.getModel(query);
        return res;
    }

    async deleteRolePermission(req: any) {
        let res: any = await Invoker.instance.invoke('RolePermission', Method.del, req, db.RolePermission);
        if (!res) res = await db.RolePermission.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.RolePermission.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.RolePermission.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.RolePermission.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.RolePermission.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.RolePermission.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.RolePermission.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.RolePermission.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

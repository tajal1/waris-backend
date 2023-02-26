const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class PermissionGroups implements IResComm {
    async createPermissionGroup(req: any) {
        let res: any = await Invoker.instance.invoke('PermissionGroup', Method.post, req, db.PermissionGroup);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.PermissionGroup.createModel(data);
        }
        return res;
    }

    async updatePermissionGroup(req: any) {
        let res: any = await Invoker.instance.invoke('PermissionGroup', Method.put, req, db.PermissionGroup);
        if (!res) {
            const model = await this.getPermissionGroup(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PermissionGroup.updateModel(model, req.body);
        }
        return res;
    }

    async patchPermissionGroup(req: any) {
        let res: any = await Invoker.instance.invoke('PermissionGroup', Method.patch, req, db.PermissionGroup);
        if (!res) {
            const model = await this.getPermissionGroup(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PermissionGroup.updateModel(model, req.body);
        }
        return res;
    }

    async getPermissionGroups(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('PermissionGroup', Method.gets, query, db.PermissionGroup);
        if (!res) res = await db.PermissionGroup.getModelCollection(query);
        return res;
    }

    async getPermissionGroup(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('PermissionGroup', Method.get, query, db.PermissionGroup);
        if (!res)
            res = await db.PermissionGroup.getModelById(req?.params?.id, 'include' in query ? query.include : null);
        return res;
    }

    async deletePermissionGroup(req: any) {
        let res: any = await Invoker.instance.invoke('PermissionGroup', Method.del, req, db.PermissionGroup);
        if (!res) res = await db.PermissionGroup.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.PermissionGroup.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.PermissionGroup.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.PermissionGroup.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.PermissionGroup.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.PermissionGroup.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.PermissionGroup.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.PermissionGroup.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

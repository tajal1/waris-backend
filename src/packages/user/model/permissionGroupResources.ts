const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class PermissionGroupResources implements IResComm {
    async createPermissionGroupResource(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PermissionGroupResource',
            Method.post,
            req,
            db.PermissionGroupResource
        );
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.PermissionGroupResource.createModel(data);
        }
        return res;
    }

    async updatePermissionGroupResource(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PermissionGroupResource',
            Method.put,
            req,
            db.PermissionGroupResource
        );
        if (!res) {
            const model = await this.getPermissionGroupResource(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PermissionGroupResource.updateModel(model, req.body);
        }
        return res;
    }

    async patchPermissionGroupResource(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PermissionGroupResource',
            Method.patch,
            req,
            db.PermissionGroupResource
        );
        if (!res) {
            const model = await this.getPermissionGroupResource(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PermissionGroupResource.updateModel(model, req.body);
        }
        return res;
    }

    async getPermissionGroupResources(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'PermissionGroupResource',
            Method.gets,
            query,
            db.PermissionGroupResource
        );
        if (!res) res = await db.PermissionGroupResource.getModelCollection(query);
        return res;
    }

    async getPermissionGroupResource(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'PermissionGroupResource',
            Method.get,
            query,
            db.PermissionGroupResource
        );
        if (!res) res = await db.PermissionGroupResource.getModel(query);
        return res;
    }

    async deletePermissionGroupResource(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PermissionGroupResource',
            Method.del,
            req,
            db.PermissionGroupResource
        );
        if (!res) res = await db.PermissionGroupResource.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.PermissionGroupResource.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.PermissionGroupResource.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.PermissionGroupResource.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.PermissionGroupResource.getModelById(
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
                return db.PermissionGroupResource.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.PermissionGroupResource.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.PermissionGroupResource.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class PermissionGroupTables implements IResComm {
    async createPermissionGroupTable(req: any) {
        let res: any = await Invoker.instance.invoke('PermissionGroupTable', Method.post, req, db.PermissionGroupTable);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.PermissionGroupTable.createModel(data);
        }
        return res;
    }

    async updatePermissionGroupTable(req: any) {
        let res: any = await Invoker.instance.invoke('PermissionGroupTable', Method.put, req, db.PermissionGroupTable);
        if (!res) {
            const model = await this.getPermissionGroupTable(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PermissionGroupTable.updateModel(model, req.body);
        }
        return res;
    }

    async patchPermissionGroupTable(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PermissionGroupTable',
            Method.patch,
            req,
            db.PermissionGroupTable
        );
        if (!res) {
            const model = await this.getPermissionGroupTable(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PermissionGroupTable.updateModel(model, req.body);
        }
        return res;
    }

    async getPermissionGroupTables(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'PermissionGroupTable',
            Method.gets,
            query,
            db.PermissionGroupTable
        );
        if (!res) res = await db.PermissionGroupTable.getModelCollection(query);
        return res;
    }

    async getPermissionGroupTable(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'PermissionGroupTable',
            Method.get,
            query,
            db.PermissionGroupTable
        );
        if (!res) res = await db.PermissionGroupTable.getModel(query);
        return res;
    }

    async deletePermissionGroupTable(req: any) {
        let res: any = await Invoker.instance.invoke('PermissionGroupTable', Method.del, req, db.PermissionGroupTable);
        if (!res) res = await db.PermissionGroupTable.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.PermissionGroupTable.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.PermissionGroupTable.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.PermissionGroupTable.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.PermissionGroupTable.getModelById(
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
                return db.PermissionGroupTable.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.PermissionGroupTable.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.PermissionGroupTable.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

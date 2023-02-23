const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class PermissionTables implements IResComm {
    async createPermissionTable(req: any) {
        let res: any = await Invoker.instance.invoke('PermissionTable', Method.post, req, db.PermissionTable);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.PermissionTable.createModel(data);
        }
        return res;
    }

    async updatePermissionTable(req: any) {
        let res: any = await Invoker.instance.invoke('PermissionTable', Method.put, req, db.PermissionTable);
        if (!res) {
            const model = await this.getPermissionTable(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PermissionTable.updateModel(model, req.body);
        }
        return res;
    }

    async patchPermissionTable(req: any) {
        let res: any = await Invoker.instance.invoke('PermissionTable', Method.patch, req, db.PermissionTable);
        if (!res) {
            const model = await this.getPermissionTable(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PermissionTable.updateModel(model, req.body);
        }
        return res;
    }

    async getPermissionTables(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('PermissionTable', Method.gets, query, db.PermissionTable);
        if (!res) res = await db.PermissionTable.getModelCollection(query);
        return res;
    }

    async getPermissionTable(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('PermissionTable', Method.get, query, db.PermissionTable);
        if (!res)
            res = await db.PermissionTable.getModelById(req?.params?.id, 'include' in query ? query.include : null);
        return res;
    }

    async deletePermissionTable(req: any) {
        let res: any = await Invoker.instance.invoke('PermissionTable', Method.del, req, db.PermissionTable);
        if (!res) res = await db.PermissionTable.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.PermissionTable.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.PermissionTable.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.PermissionTable.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.PermissionTable.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.PermissionTable.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.PermissionTable.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.PermissionTable.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

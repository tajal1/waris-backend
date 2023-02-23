const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class Roles implements IResComm {
    async createRole(req: any) {
        let res: any = await Invoker.instance.invoke('Role', Method.post, req, db.Role);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.Role.createModel(data);
        }
        return res;
    }

    async updateRole(req: any) {
        let res: any = await Invoker.instance.invoke('Role', Method.put, req, db.Role);
        if (!res) {
            const model = await this.getRole(req);
            if (model === null) return Promise.resolve(null);
            res = await db.Role.updateModel(model, req.body);
        }
        return res;
    }

    async patchRole(req: any) {
        let res: any = await Invoker.instance.invoke('Role', Method.patch, req, db.Role);
        if (!res) {
            const model = await this.getRole(req);
            if (model === null) return Promise.resolve(null);
            res = await db.Role.updateModel(model, req.body);
        }
        return res;
    }

    async getRoles(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('Role', Method.gets, query, db.Role);
        if (!res) res = await db.Role.getModelCollection(query);
        return res;
    }

    async getRole(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('Role', Method.get, query, db.Role);
        if (!res) res = await db.Role.getModelById(req?.params?.id, 'include' in query ? query.include : null);
        return res;
    }

    async deleteRole(req: any) {
        let res: any = await Invoker.instance.invoke('Role', Method.del, req, db.Role);
        if (!res) res = await db.Role.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.Role.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.Role.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.Role.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.Role.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.Role.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.Role.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.Role.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

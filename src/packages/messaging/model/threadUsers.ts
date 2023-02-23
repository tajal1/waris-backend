const db = require('../db/models');
const messagingQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class ThreadUsers implements IResComm {
    async createThreadUser(req: any) {
        let res: any = await Invoker.instance.invoke('ThreadUser', Method.post, req, db.ThreadUser);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.ThreadUser.createModel(data);
        }
        return res;
    }

    async updateThreadUser(req: any) {
        let res: any = await Invoker.instance.invoke('ThreadUser', Method.put, req, db.ThreadUser);
        if (!res) {
            const model = await this.getThreadUser(req);
            if (model === null) return Promise.resolve(null);
            res = await db.ThreadUser.updateModel(model, req.body);
        }
        return res;
    }

    async patchThreadUser(req: any) {
        let res: any = await Invoker.instance.invoke('ThreadUser', Method.patch, req, db.ThreadUser);
        if (!res) {
            const model = await this.getThreadUser(req);
            if (model === null) return Promise.resolve(null);
            res = await db.ThreadUser.updateModel(model, req.body);
        }
        return res;
    }

    async getThreadUsers(req: any) {
        const query = await messagingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('ThreadUser', Method.gets, query, db.ThreadUser);
        if (!res) res = await db.ThreadUser.getModelCollection(query);
        return res;
    }

    async getThreadUser(req: any) {
        const query = await messagingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('ThreadUser', Method.get, query, db.ThreadUser);
        if (!res) res = await db.ThreadUser.getModel(query);
        return res;
    }

    async deleteThreadUser(req: any) {
        let res: any = await Invoker.instance.invoke('ThreadUser', Method.del, req, db.ThreadUser);
        if (!res) res = await db.ThreadUser.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await messagingQueryParser.parse(query);
        return isCollection
            ? db.ThreadUser.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.ThreadUser.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.ThreadUser.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.ThreadUser.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.ThreadUser.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.ThreadUser.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.ThreadUser.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

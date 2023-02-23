const db = require('../db/models');
const messagingQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class Threads implements IResComm {
    async createThread(req: any) {
        let res: any = await Invoker.instance.invoke('Thread', Method.post, req, db.Thread);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.Thread.createModel(data);
        }
        return res;
    }

    async updateThread(req: any) {
        let res: any = await Invoker.instance.invoke('Thread', Method.put, req, db.Thread);
        if (!res) {
            const model = await this.getThread(req);
            if (model === null) return Promise.resolve(null);
            res = await db.Thread.updateModel(model, req.body);
        }
        return res;
    }

    async patchThread(req: any) {
        let res: any = await Invoker.instance.invoke('Thread', Method.patch, req, db.Thread);
        if (!res) {
            const model = await this.getThread(req);
            if (model === null) return Promise.resolve(null);
            res = await db.Thread.updateModel(model, req.body);
        }
        return res;
    }

    async getThreads(req: any) {
        const query = await messagingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('Thread', Method.gets, query, db.Thread);
        if (!res) res = await db.Thread.getModelCollection(query);
        return res;
    }

    async getThread(req: any) {
        const query = await messagingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('Thread', Method.get, query, db.Thread);
        if (!res) res = await db.Thread.getModelById(req?.params?.id, 'include' in query ? query.include : null);
        return res;
    }

    async deleteThread(req: any) {
        let res: any = await Invoker.instance.invoke('Thread', Method.del, req, db.Thread);
        if (!res) res = await db.Thread.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await messagingQueryParser.parse(query);
        return isCollection
            ? db.Thread.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.Thread.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.Thread.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.Thread.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.Thread.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.Thread.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.Thread.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

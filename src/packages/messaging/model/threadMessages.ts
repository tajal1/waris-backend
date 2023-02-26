const db = require('../db/models');
const messagingQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class ThreadMessages implements IResComm {
    async createThreadMessage(req: any) {
        let res: any = await Invoker.instance.invoke('ThreadMessage', Method.post, req, db.ThreadMessage);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.ThreadMessage.createModel(data);
        }
        return res;
    }

    async updateThreadMessage(req: any) {
        let res: any = await Invoker.instance.invoke('ThreadMessage', Method.put, req, db.ThreadMessage);
        if (!res) {
            const model = await this.getThreadMessage(req);
            if (model === null) return Promise.resolve(null);
            res = await db.ThreadMessage.updateModel(model, req.body);
        }
        return res;
    }

    async patchThreadMessage(req: any) {
        let res: any = await Invoker.instance.invoke('ThreadMessage', Method.patch, req, db.ThreadMessage);
        if (!res) {
            const model = await this.getThreadMessage(req);
            if (model === null) return Promise.resolve(null);
            res = await db.ThreadMessage.updateModel(model, req.body);
        }
        return res;
    }

    async getThreadMessages(req: any) {
        const query = await messagingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('ThreadMessage', Method.gets, query, db.ThreadMessage);
        if (!res) res = await db.ThreadMessage.getModelCollection(query);
        return res;
    }

    async getThreadMessage(req: any) {
        const query = await messagingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('ThreadMessage', Method.get, query, db.ThreadMessage);
        if (!res) res = await db.ThreadMessage.getModel(query);
        return res;
    }

    async deleteThreadMessage(req: any) {
        let res: any = await Invoker.instance.invoke('ThreadMessage', Method.del, req, db.ThreadMessage);
        if (!res) res = await db.ThreadMessage.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await messagingQueryParser.parse(query);
        return isCollection
            ? db.ThreadMessage.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.ThreadMessage.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.ThreadMessage.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.ThreadMessage.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.ThreadMessage.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.ThreadMessage.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.ThreadMessage.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

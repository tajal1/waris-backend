const db = require('../db/models');
const messagingQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class ThreadDrafts implements IResComm {
    async createThreadDraft(req: any) {
        let res: any = await Invoker.instance.invoke('ThreadDraft', Method.post, req, db.ThreadDraft);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.ThreadDraft.createModel(data);
        }
        return res;
    }

    async updateThreadDraft(req: any) {
        let res: any = await Invoker.instance.invoke('ThreadDraft', Method.put, req, db.ThreadDraft);
        if (!res) {
            const model = await this.getThreadDraft(req);
            if (model === null) return Promise.resolve(null);
            res = await db.ThreadDraft.updateModel(model, req.body);
        }
        return res;
    }

    async patchThreadDraft(req: any) {
        let res: any = await Invoker.instance.invoke('ThreadDraft', Method.patch, req, db.ThreadDraft);
        if (!res) {
            const model = await this.getThreadDraft(req);
            if (model === null) return Promise.resolve(null);
            res = await db.ThreadDraft.updateModel(model, req.body);
        }
        return res;
    }

    async getThreadDrafts(req: any) {
        const query = await messagingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('ThreadDraft', Method.gets, query, db.ThreadDraft);
        if (!res) res = await db.ThreadDraft.getModelCollection(query);
        return res;
    }

    async getThreadDraft(req: any) {
        const query = await messagingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('ThreadDraft', Method.get, query, db.ThreadDraft);
        if (!res) res = await db.ThreadDraft.getModel(query);
        return res;
    }

    async deleteThreadDraft(req: any) {
        let res: any = await Invoker.instance.invoke('ThreadDraft', Method.del, req, db.ThreadDraft);
        if (!res) res = await db.ThreadDraft.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await messagingQueryParser.parse(query);
        return isCollection
            ? db.ThreadDraft.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.ThreadDraft.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.ThreadDraft.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.ThreadDraft.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.ThreadDraft.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.ThreadDraft.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.ThreadDraft.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

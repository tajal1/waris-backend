const db = require('../db/models');
const messagingQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class ThreadDraftAttachments implements IResComm {
    async createThreadDraftAttachment(req: any) {
        let res: any = await Invoker.instance.invoke(
            'ThreadDraftAttachment',
            Method.post,
            req,
            db.ThreadDraftAttachment
        );
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.ThreadDraftAttachment.createModel(data);
        }
        return res;
    }

    async updateThreadDraftAttachment(req: any) {
        let res: any = await Invoker.instance.invoke(
            'ThreadDraftAttachment',
            Method.put,
            req,
            db.ThreadDraftAttachment
        );
        if (!res) {
            const model = await this.getThreadDraftAttachment(req);
            if (model === null) return Promise.resolve(null);
            res = await db.ThreadDraftAttachment.updateModel(model, req.body);
        }
        return res;
    }

    async patchThreadDraftAttachment(req: any) {
        let res: any = await Invoker.instance.invoke(
            'ThreadDraftAttachment',
            Method.patch,
            req,
            db.ThreadDraftAttachment
        );
        if (!res) {
            const model = await this.getThreadDraftAttachment(req);
            if (model === null) return Promise.resolve(null);
            res = await db.ThreadDraftAttachment.updateModel(model, req.body);
        }
        return res;
    }

    async getThreadDraftAttachments(req: any) {
        const query = await messagingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'ThreadDraftAttachment',
            Method.gets,
            query,
            db.ThreadDraftAttachment
        );
        if (!res) res = await db.ThreadDraftAttachment.getModelCollection(query);
        return res;
    }

    async getThreadDraftAttachment(req: any) {
        const query = await messagingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'ThreadDraftAttachment',
            Method.get,
            query,
            db.ThreadDraftAttachment
        );
        if (!res) res = await db.ThreadDraftAttachment.getModel(query);
        return res;
    }

    async deleteThreadDraftAttachment(req: any) {
        let res: any = await Invoker.instance.invoke(
            'ThreadDraftAttachment',
            Method.del,
            req,
            db.ThreadDraftAttachment
        );
        if (!res) res = await db.ThreadDraftAttachment.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await messagingQueryParser.parse(query);
        return isCollection
            ? db.ThreadDraftAttachment.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.ThreadDraftAttachment.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.ThreadDraftAttachment.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.ThreadDraftAttachment.getModelById(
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
                return db.ThreadDraftAttachment.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.ThreadDraftAttachment.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.ThreadDraftAttachment.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

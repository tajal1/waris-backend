const db = require('../db/models');
const messagingQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class ThreadMessageAttachments implements IResComm {
    async createThreadMessageAttachment(req: any) {
        let res: any = await Invoker.instance.invoke(
            'ThreadMessageAttachment',
            Method.post,
            req,
            db.ThreadMessageAttachment
        );
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.ThreadMessageAttachment.createModel(data);
        }
        return res;
    }

    async updateThreadMessageAttachment(req: any) {
        let res: any = await Invoker.instance.invoke(
            'ThreadMessageAttachment',
            Method.put,
            req,
            db.ThreadMessageAttachment
        );
        if (!res) {
            const model = await this.getThreadMessageAttachment(req);
            if (model === null) return Promise.resolve(null);
            res = await db.ThreadMessageAttachment.updateModel(model, req.body);
        }
        return res;
    }

    async patchThreadMessageAttachment(req: any) {
        let res: any = await Invoker.instance.invoke(
            'ThreadMessageAttachment',
            Method.patch,
            req,
            db.ThreadMessageAttachment
        );
        if (!res) {
            const model = await this.getThreadMessageAttachment(req);
            if (model === null) return Promise.resolve(null);
            res = await db.ThreadMessageAttachment.updateModel(model, req.body);
        }
        return res;
    }

    async getThreadMessageAttachments(req: any) {
        const query = await messagingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'ThreadMessageAttachment',
            Method.gets,
            query,
            db.ThreadMessageAttachment
        );
        if (!res) res = await db.ThreadMessageAttachment.getModelCollection(query);
        return res;
    }

    async getThreadMessageAttachment(req: any) {
        const query = await messagingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'ThreadMessageAttachment',
            Method.get,
            query,
            db.ThreadMessageAttachment
        );
        if (!res) res = await db.ThreadMessageAttachment.getModel(query);
        return res;
    }

    async deleteThreadMessageAttachment(req: any) {
        let res: any = await Invoker.instance.invoke(
            'ThreadMessageAttachment',
            Method.del,
            req,
            db.ThreadMessageAttachment
        );
        if (!res) res = await db.ThreadMessageAttachment.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await messagingQueryParser.parse(query);
        return isCollection
            ? db.ThreadMessageAttachment.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.ThreadMessageAttachment.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.ThreadMessageAttachment.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.ThreadMessageAttachment.getModelById(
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
                return db.ThreadMessageAttachment.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.ThreadMessageAttachment.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.ThreadMessageAttachment.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

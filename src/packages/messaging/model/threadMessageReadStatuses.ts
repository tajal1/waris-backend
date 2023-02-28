const db = require('../db/models');
const messagingQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class ThreadMessageReadStatuses implements IResComm {
    async createThreadMessageReadStatus(req: any) {
        let res: any = await Invoker.instance.invoke(
            'ThreadMessageReadStatus',
            Method.post,
            req,
            db.ThreadMessageReadStatus
        );
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.ThreadMessageReadStatus.createModel(data);
        }
        return res;
    }

    async updateThreadMessageReadStatus(req: any) {
        let res: any = await Invoker.instance.invoke(
            'ThreadMessageReadStatus',
            Method.put,
            req,
            db.ThreadMessageReadStatus
        );
        if (!res) {
            const model = await this.getThreadMessageReadStatus(req);
            if (model === null) return Promise.resolve(null);
            res = await db.ThreadMessageReadStatus.updateModel(model, req.body);
        }
        return res;
    }

    async patchThreadMessageReadStatus(req: any) {
        let res: any = await Invoker.instance.invoke(
            'ThreadMessageReadStatus',
            Method.patch,
            req,
            db.ThreadMessageReadStatus
        );
        if (!res) {
            const model = await this.getThreadMessageReadStatus(req);
            if (model === null) return Promise.resolve(null);
            res = await db.ThreadMessageReadStatus.updateModel(model, req.body);
        }
        return res;
    }

    async getThreadMessageReadStatuses(req: any) {
        const query = await messagingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'ThreadMessageReadStatus',
            Method.gets,
            query,
            db.ThreadMessageReadStatus
        );
        if (!res) res = await db.ThreadMessageReadStatus.getModelCollection(query);
        return res;
    }

    async getThreadMessageReadStatus(req: any) {
        const query = await messagingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'ThreadMessageReadStatus',
            Method.get,
            query,
            db.ThreadMessageReadStatus
        );
        if (!res) res = await db.ThreadMessageReadStatus.getModel(query);
        return res;
    }

    async deleteThreadMessageReadStatus(req: any) {
        let res: any = await Invoker.instance.invoke(
            'ThreadMessageReadStatus',
            Method.del,
            req,
            db.ThreadMessageReadStatus
        );
        if (!res) res = await db.ThreadMessageReadStatus.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await messagingQueryParser.parse(query);
        return isCollection
            ? db.ThreadMessageReadStatus.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.ThreadMessageReadStatus.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.ThreadMessageReadStatus.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.ThreadMessageReadStatus.getModelById(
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
                return db.ThreadMessageReadStatus.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.ThreadMessageReadStatus.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.ThreadMessageReadStatus.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

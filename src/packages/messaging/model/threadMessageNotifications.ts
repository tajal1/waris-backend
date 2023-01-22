const db = require('../db/models');
const messagingQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class ThreadMessageNotifications implements IResComm {
    async createThreadMessageNotification(req: any) {
        let res: any = await Invoker.instance.invoke(
            'ThreadMessageNotification',
            Method.post,
            req,
            db.ThreadMessageNotification
        );
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.ThreadMessageNotification.createModel(data);
        }
        return res;
    }

    async updateThreadMessageNotification(req: any) {
        let res: any = await Invoker.instance.invoke(
            'ThreadMessageNotification',
            Method.put,
            req,
            db.ThreadMessageNotification
        );
        if (!res) {
            const model = await this.getThreadMessageNotification(req);
            if (model === null) return Promise.resolve(null);
            res = await db.ThreadMessageNotification.updateModel(model, req.body);
        }
        return res;
    }

    async patchThreadMessageNotification(req: any) {
        let res: any = await Invoker.instance.invoke(
            'ThreadMessageNotification',
            Method.patch,
            req,
            db.ThreadMessageNotification
        );
        if (!res) {
            const model = await this.getThreadMessageNotification(req);
            if (model === null) return Promise.resolve(null);
            res = await db.ThreadMessageNotification.updateModel(model, req.body);
        }
        return res;
    }

    async getThreadMessageNotifications(req: any) {
        const query = await messagingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'ThreadMessageNotification',
            Method.gets,
            query,
            db.ThreadMessageNotification
        );
        if (!res) res = await db.ThreadMessageNotification.getModelCollection(query);
        return res;
    }

    async getThreadMessageNotification(req: any) {
        const query = await messagingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'ThreadMessageNotification',
            Method.get,
            query,
            db.ThreadMessageNotification
        );
        if (!res)
            res = await db.ThreadMessageNotification.getModelById(
                req?.params?.id,
                'include' in query ? query.include : null
            );
        return res;
    }
    async deleteThreadMessageNotification(req: any) {
        let res: any = await Invoker.instance.invoke(
            'ThreadMessageNotification',
            Method.del,
            req,
            db.ThreadMessageNotification
        );
        if (!res) res = await db.ThreadMessageNotification.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    get(query: any, isCollection: boolean = false) {
        return isCollection
            ? db.ThreadMessageNotification.getModelCollection(query)
            : db.ThreadMessageNotification.getModelById(query?.params?.id, 'include' in query ? query.include : null);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.ThreadMessageNotification.getModelById(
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
                return db.ThreadMessageNotification.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.ThreadMessageNotification.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.ThreadMessageNotification.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

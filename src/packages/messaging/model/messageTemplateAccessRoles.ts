const db = require('../db/models');
const messagingQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class MessageTemplateAccessRoles implements IResComm {
    async createMessageTemplateAccessRole(req: any) {
        let res: any = await Invoker.instance.invoke(
            'MessageTemplateAccessRole',
            Method.post,
            req,
            db.MessageTemplateAccessRole
        );
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.MessageTemplateAccessRole.createModel(data);
        }
        return res;
    }

    async updateMessageTemplateAccessRole(req: any) {
        let res: any = await Invoker.instance.invoke(
            'MessageTemplateAccessRole',
            Method.put,
            req,
            db.MessageTemplateAccessRole
        );
        if (!res) {
            const model = await this.getMessageTemplateAccessRole(req);
            if (model === null) return Promise.resolve(null);
            res = await db.MessageTemplateAccessRole.updateModel(model, req.body);
        }
        return res;
    }

    async patchMessageTemplateAccessRole(req: any) {
        let res: any = await Invoker.instance.invoke(
            'MessageTemplateAccessRole',
            Method.patch,
            req,
            db.MessageTemplateAccessRole
        );
        if (!res) {
            const model = await this.getMessageTemplateAccessRole(req);
            if (model === null) return Promise.resolve(null);
            res = await db.MessageTemplateAccessRole.updateModel(model, req.body);
        }
        return res;
    }

    async getMessageTemplateAccessRoles(req: any) {
        const query = await messagingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'MessageTemplateAccessRole',
            Method.gets,
            query,
            db.MessageTemplateAccessRole
        );
        if (!res) res = await db.MessageTemplateAccessRole.getModelCollection(query);
        return res;
    }

    async getMessageTemplateAccessRole(req: any) {
        const query = await messagingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'MessageTemplateAccessRole',
            Method.get,
            query,
            db.MessageTemplateAccessRole
        );
        if (!res) res = await db.MessageTemplateAccessRole.getModel(query);
        return res;
    }

    async deleteMessageTemplateAccessRole(req: any) {
        let res: any = await Invoker.instance.invoke(
            'MessageTemplateAccessRole',
            Method.del,
            req,
            db.MessageTemplateAccessRole
        );
        if (!res) res = await db.MessageTemplateAccessRole.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await messagingQueryParser.parse(query);
        return isCollection
            ? db.MessageTemplateAccessRole.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.MessageTemplateAccessRole.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.MessageTemplateAccessRole.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.MessageTemplateAccessRole.getModelById(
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
                return db.MessageTemplateAccessRole.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.MessageTemplateAccessRole.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.MessageTemplateAccessRole.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

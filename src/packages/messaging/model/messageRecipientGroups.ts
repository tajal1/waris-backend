const db = require('../db/models');
const messagingQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class MessageRecipientGroups implements IResComm {
    async createMessageRecipientGroup(req: any) {
        let res: any = await Invoker.instance.invoke(
            'MessageRecipientGroup',
            Method.post,
            req,
            db.MessageRecipientGroup
        );
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.MessageRecipientGroup.createModel(data);
        }
        return res;
    }

    async updateMessageRecipientGroup(req: any) {
        let res: any = await Invoker.instance.invoke(
            'MessageRecipientGroup',
            Method.put,
            req,
            db.MessageRecipientGroup
        );
        if (!res) {
            const model = await this.getMessageRecipientGroup(req);
            if (model === null) return Promise.resolve(null);
            res = await db.MessageRecipientGroup.updateModel(model, req.body);
        }
        return res;
    }

    async patchMessageRecipientGroup(req: any) {
        let res: any = await Invoker.instance.invoke(
            'MessageRecipientGroup',
            Method.patch,
            req,
            db.MessageRecipientGroup
        );
        if (!res) {
            const model = await this.getMessageRecipientGroup(req);
            if (model === null) return Promise.resolve(null);
            res = await db.MessageRecipientGroup.updateModel(model, req.body);
        }
        return res;
    }

    async getMessageRecipientGroups(req: any) {
        const query = await messagingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'MessageRecipientGroup',
            Method.gets,
            query,
            db.MessageRecipientGroup
        );
        if (!res) res = await db.MessageRecipientGroup.getModelCollection(query);
        return res;
    }

    async getMessageRecipientGroup(req: any) {
        const query = await messagingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'MessageRecipientGroup',
            Method.get,
            query,
            db.MessageRecipientGroup
        );
        if (!res)
            res = await db.MessageRecipientGroup.getModelById(
                req?.params?.id,
                'include' in query ? query.include : null
            );
        return res;
    }

    async deleteMessageRecipientGroup(req: any) {
        let res: any = await Invoker.instance.invoke(
            'MessageRecipientGroup',
            Method.del,
            req,
            db.MessageRecipientGroup
        );
        if (!res) res = await db.MessageRecipientGroup.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await messagingQueryParser.parse(query);
        return isCollection
            ? db.MessageRecipientGroup.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.MessageRecipientGroup.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.MessageRecipientGroup.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.MessageRecipientGroup.getModelById(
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
                return db.MessageRecipientGroup.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.MessageRecipientGroup.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.MessageRecipientGroup.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

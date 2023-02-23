const db = require('../db/models');
const messagingQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class MessageTemplates implements IResComm {
    async createMessageTemplate(req: any) {
        let res: any = await Invoker.instance.invoke('MessageTemplate', Method.post, req, db.MessageTemplate);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.MessageTemplate.createModel(data);
        }
        return res;
    }

    async updateMessageTemplate(req: any) {
        let res: any = await Invoker.instance.invoke('MessageTemplate', Method.put, req, db.MessageTemplate);
        if (!res) {
            const model = await this.getMessageTemplate(req);
            if (model === null) return Promise.resolve(null);
            res = await db.MessageTemplate.updateModel(model, req.body);
        }
        return res;
    }

    async patchMessageTemplate(req: any) {
        let res: any = await Invoker.instance.invoke('MessageTemplate', Method.patch, req, db.MessageTemplate);
        if (!res) {
            const model = await this.getMessageTemplate(req);
            if (model === null) return Promise.resolve(null);
            res = await db.MessageTemplate.updateModel(model, req.body);
        }
        return res;
    }

    async getMessageTemplates(req: any) {
        const query = await messagingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('MessageTemplate', Method.gets, query, db.MessageTemplate);
        if (!res) res = await db.MessageTemplate.getModelCollection(query);
        return res;
    }

    async getMessageTemplate(req: any) {
        const query = await messagingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('MessageTemplate', Method.get, query, db.MessageTemplate);
        if (!res)
            res = await db.MessageTemplate.getModelById(req?.params?.id, 'include' in query ? query.include : null);
        return res;
    }

    async deleteMessageTemplate(req: any) {
        let res: any = await Invoker.instance.invoke('MessageTemplate', Method.del, req, db.MessageTemplate);
        if (!res) res = await db.MessageTemplate.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await messagingQueryParser.parse(query);
        return isCollection
            ? db.MessageTemplate.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.MessageTemplate.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.MessageTemplate.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.MessageTemplate.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.MessageTemplate.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.MessageTemplate.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.MessageTemplate.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

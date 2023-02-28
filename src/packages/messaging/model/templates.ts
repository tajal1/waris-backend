const db = require('../db/models');
const messagingQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class Templates implements IResComm {
    async createTemplate(req: any) {
        let res: any = await Invoker.instance.invoke('Template', Method.post, req, db.Template);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.Template.createModel(data);
        }
        return res;
    }

    async updateTemplate(req: any) {
        let res: any = await Invoker.instance.invoke('Template', Method.put, req, db.Template);
        if (!res) {
            const model = await this.getTemplate(req);
            if (model === null) return Promise.resolve(null);
            res = await db.Template.updateModel(model, req.body);
        }
        return res;
    }

    async patchTemplate(req: any) {
        let res: any = await Invoker.instance.invoke('Template', Method.patch, req, db.Template);
        if (!res) {
            const model = await this.getTemplate(req);
            if (model === null) return Promise.resolve(null);
            res = await db.Template.updateModel(model, req.body);
        }
        return res;
    }

    async getTemplates(req: any) {
        const query = await messagingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('Template', Method.gets, query, db.Template);
        if (!res) res = await db.Template.getModelCollection(query);
        return res;
    }

    async getTemplate(req: any) {
        const query = await messagingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('Template', Method.get, query, db.Template);
        if (!res) res = await db.Template.getModelById(req?.params?.id, 'include' in query ? query.include : null);
        return res;
    }

    async deleteTemplate(req: any) {
        let res: any = await Invoker.instance.invoke('Template', Method.del, req, db.Template);
        if (!res) res = await db.Template.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await messagingQueryParser.parse(query);
        return isCollection
            ? db.Template.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.Template.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.Template.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.Template.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.Template.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.Template.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.Template.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

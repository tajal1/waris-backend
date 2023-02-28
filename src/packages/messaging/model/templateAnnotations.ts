const db = require('../db/models');
const messagingQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class TemplateAnnotations implements IResComm {
    async createTemplateAnnotation(req: any) {
        let res: any = await Invoker.instance.invoke('TemplateAnnotation', Method.post, req, db.TemplateAnnotation);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.TemplateAnnotation.createModel(data);
        }
        return res;
    }

    async updateTemplateAnnotation(req: any) {
        let res: any = await Invoker.instance.invoke('TemplateAnnotation', Method.put, req, db.TemplateAnnotation);
        if (!res) {
            const model = await this.getTemplateAnnotation(req);
            if (model === null) return Promise.resolve(null);
            res = await db.TemplateAnnotation.updateModel(model, req.body);
        }
        return res;
    }

    async patchTemplateAnnotation(req: any) {
        let res: any = await Invoker.instance.invoke('TemplateAnnotation', Method.patch, req, db.TemplateAnnotation);
        if (!res) {
            const model = await this.getTemplateAnnotation(req);
            if (model === null) return Promise.resolve(null);
            res = await db.TemplateAnnotation.updateModel(model, req.body);
        }
        return res;
    }

    async getTemplateAnnotations(req: any) {
        const query = await messagingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('TemplateAnnotation', Method.gets, query, db.TemplateAnnotation);
        if (!res) res = await db.TemplateAnnotation.getModelCollection(query);
        return res;
    }

    async getTemplateAnnotation(req: any) {
        const query = await messagingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('TemplateAnnotation', Method.get, query, db.TemplateAnnotation);
        if (!res)
            res = await db.TemplateAnnotation.getModelById(req?.params?.id, 'include' in query ? query.include : null);
        return res;
    }

    async deleteTemplateAnnotation(req: any) {
        let res: any = await Invoker.instance.invoke('TemplateAnnotation', Method.del, req, db.TemplateAnnotation);
        if (!res) res = await db.TemplateAnnotation.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await messagingQueryParser.parse(query);
        return isCollection
            ? db.TemplateAnnotation.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.TemplateAnnotation.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.TemplateAnnotation.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.TemplateAnnotation.getModelById(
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
                return db.TemplateAnnotation.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.TemplateAnnotation.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.TemplateAnnotation.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

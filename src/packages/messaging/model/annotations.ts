const db = require('../db/models');
const messagingQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class Annotations implements IResComm {
    async createAnnotation(req: any) {
        let res: any = await Invoker.instance.invoke('Annotation', Method.post, req, db.Annotation);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.Annotation.createModel(data);
        }
        return res;
    }

    async updateAnnotation(req: any) {
        let res: any = await Invoker.instance.invoke('Annotation', Method.put, req, db.Annotation);
        if (!res) {
            const model = await this.getAnnotation(req);
            if (model === null) return Promise.resolve(null);
            res = await db.Annotation.updateModel(model, req.body);
        }
        return res;
    }

    async patchAnnotation(req: any) {
        let res: any = await Invoker.instance.invoke('Annotation', Method.patch, req, db.Annotation);
        if (!res) {
            const model = await this.getAnnotation(req);
            if (model === null) return Promise.resolve(null);
            res = await db.Annotation.updateModel(model, req.body);
        }
        return res;
    }

    async getAnnotations(req: any) {
        const query = await messagingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('Annotation', Method.gets, query, db.Annotation);
        if (!res) res = await db.Annotation.getModelCollection(query);
        return res;
    }

    async getAnnotation(req: any) {
        const query = await messagingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('Annotation', Method.get, query, db.Annotation);
        if (!res) res = await db.Annotation.getModelById(req?.params?.id, 'include' in query ? query.include : null);
        return res;
    }

    async deleteAnnotation(req: any) {
        let res: any = await Invoker.instance.invoke('Annotation', Method.del, req, db.Annotation);
        if (!res) res = await db.Annotation.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await messagingQueryParser.parse(query);
        return isCollection
            ? db.Annotation.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.Annotation.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.Annotation.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.Annotation.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.Annotation.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.Annotation.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.Annotation.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

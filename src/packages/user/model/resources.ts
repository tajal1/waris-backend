const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class Resources implements IResComm {
    async createResource(req: any) {
        let res: any = await Invoker.instance.invoke('Resource', Method.post, req, db.Resource);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.Resource.createModel(data);
        }
        return res;
    }

    async updateResource(req: any) {
        let res: any = await Invoker.instance.invoke('Resource', Method.put, req, db.Resource);
        if (!res) {
            const model = await this.getResource(req);
            if (model === null) return Promise.resolve(null);
            res = await db.Resource.updateModel(model, req.body);
        }
        return res;
    }

    async patchResource(req: any) {
        let res: any = await Invoker.instance.invoke('Resource', Method.patch, req, db.Resource);
        if (!res) {
            const model = await this.getResource(req);
            if (model === null) return Promise.resolve(null);
            res = await db.Resource.updateModel(model, req.body);
        }
        return res;
    }

    async getResources(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('Resource', Method.gets, query, db.Resource);
        if (!res) res = await db.Resource.getModelCollection(query);
        return res;
    }

    async getResource(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('Resource', Method.get, query, db.Resource);
        if (!res) res = await db.Resource.getModelById(req?.params?.id, 'include' in query ? query.include : null);
        return res;
    }

    async deleteResource(req: any) {
        let res: any = await Invoker.instance.invoke('Resource', Method.del, req, db.Resource);
        if (!res) res = await db.Resource.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.Resource.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.Resource.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.Resource.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.Resource.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.Resource.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.Resource.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.Resource.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

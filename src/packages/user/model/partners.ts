const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class Partners implements IResComm {
    async createPartner(req: any) {
        let res: any = await Invoker.instance.invoke('Partner', Method.post, req, db.Partner);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.Partner.createModel(data);
        }
        return res;
    }

    async updatePartner(req: any) {
        let res: any = await Invoker.instance.invoke('Partner', Method.put, req, db.Partner);
        if (!res) {
            const model = await this.getPartner(req);
            if (model === null) return Promise.resolve(null);
            res = await db.Partner.updateModel(model, req.body);
        }
        return res;
    }

    async patchPartner(req: any) {
        let res: any = await Invoker.instance.invoke('Partner', Method.patch, req, db.Partner);
        if (!res) {
            const model = await this.getPartner(req);
            if (model === null) return Promise.resolve(null);
            res = await db.Partner.updateModel(model, req.body);
        }
        return res;
    }

    async getPartners(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('Partner', Method.gets, query, db.Partner);
        if (!res) res = await db.Partner.getModelCollection(query);
        return res;
    }

    async getPartner(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('Partner', Method.get, query, db.Partner);
        if (!res) res = await db.Partner.getModelById(req?.params?.id, 'include' in query ? query.include : null);
        return res;
    }

    async deletePartner(req: any) {
        let res: any = await Invoker.instance.invoke('Partner', Method.del, req, db.Partner);
        if (!res) res = await db.Partner.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.Partner.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.Partner.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.Partner.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.Partner.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.Partner.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.Partner.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.Partner.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

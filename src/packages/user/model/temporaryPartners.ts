const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class TemporaryPartners implements IResComm {
    async createTemporaryPartner(req: any) {
        let res: any = await Invoker.instance.invoke('TemporaryPartner', Method.post, req, db.TemporaryPartner);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.TemporaryPartner.createModel(data);
        }
        return res;
    }

    async updateTemporaryPartner(req: any) {
        let res: any = await Invoker.instance.invoke('TemporaryPartner', Method.put, req, db.TemporaryPartner);
        if (!res) {
            const model = await this.getTemporaryPartner(req);
            if (model === null) return Promise.resolve(null);
            res = await db.TemporaryPartner.updateModel(model, req.body);
        }
        return res;
    }

    async patchTemporaryPartner(req: any) {
        let res: any = await Invoker.instance.invoke('TemporaryPartner', Method.patch, req, db.TemporaryPartner);
        if (!res) {
            const model = await this.getTemporaryPartner(req);
            if (model === null) return Promise.resolve(null);
            res = await db.TemporaryPartner.updateModel(model, req.body);
        }
        return res;
    }

    async getTemporaryPartners(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('TemporaryPartner', Method.gets, query, db.TemporaryPartner);
        if (!res) res = await db.TemporaryPartner.getModelCollection(query);
        return res;
    }

    async getTemporaryPartner(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('TemporaryPartner', Method.get, query, db.TemporaryPartner);
        if (!res)
            res = await db.TemporaryPartner.getModelById(req?.params?.id, 'include' in query ? query.include : null);
        return res;
    }

    async deleteTemporaryPartner(req: any) {
        let res: any = await Invoker.instance.invoke('TemporaryPartner', Method.del, req, db.TemporaryPartner);
        if (!res) res = await db.TemporaryPartner.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.TemporaryPartner.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.TemporaryPartner.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.TemporaryPartner.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.TemporaryPartner.getModelById(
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
                return db.TemporaryPartner.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.TemporaryPartner.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.TemporaryPartner.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

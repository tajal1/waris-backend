const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class PartnerAccounts implements IResComm {
    async createPartnerAccount(req: any) {
        let res: any = await Invoker.instance.invoke('PartnerAccount', Method.post, req, db.PartnerAccount);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.PartnerAccount.createModel(data);
        }
        return res;
    }

    async updatePartnerAccount(req: any) {
        let res: any = await Invoker.instance.invoke('PartnerAccount', Method.put, req, db.PartnerAccount);
        if (!res) {
            const model = await this.getPartnerAccount(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PartnerAccount.updateModel(model, req.body);
        }
        return res;
    }

    async patchPartnerAccount(req: any) {
        let res: any = await Invoker.instance.invoke('PartnerAccount', Method.patch, req, db.PartnerAccount);
        if (!res) {
            const model = await this.getPartnerAccount(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PartnerAccount.updateModel(model, req.body);
        }
        return res;
    }

    async getPartnerAccounts(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('PartnerAccount', Method.gets, query, db.PartnerAccount);
        if (!res) res = await db.PartnerAccount.getModelCollection(query);
        return res;
    }

    async getPartnerAccount(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('PartnerAccount', Method.get, query, db.PartnerAccount);
        if (!res) res = await db.PartnerAccount.getModel(query);
        return res;
    }

    async deletePartnerAccount(req: any) {
        let res: any = await Invoker.instance.invoke('PartnerAccount', Method.del, req, db.PartnerAccount);
        if (!res) res = await db.PartnerAccount.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.PartnerAccount.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.PartnerAccount.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.PartnerAccount.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.PartnerAccount.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.PartnerAccount.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.PartnerAccount.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.PartnerAccount.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

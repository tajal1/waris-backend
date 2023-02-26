const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class PartnerAccountRoles implements IResComm {
    async createPartnerAccountRole(req: any) {
        let res: any = await Invoker.instance.invoke('PartnerAccountRole', Method.post, req, db.PartnerAccountRole);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.PartnerAccountRole.createModel(data);
        }
        return res;
    }

    async updatePartnerAccountRole(req: any) {
        let res: any = await Invoker.instance.invoke('PartnerAccountRole', Method.put, req, db.PartnerAccountRole);
        if (!res) {
            const model = await this.getPartnerAccountRole(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PartnerAccountRole.updateModel(model, req.body);
        }
        return res;
    }

    async patchPartnerAccountRole(req: any) {
        let res: any = await Invoker.instance.invoke('PartnerAccountRole', Method.patch, req, db.PartnerAccountRole);
        if (!res) {
            const model = await this.getPartnerAccountRole(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PartnerAccountRole.updateModel(model, req.body);
        }
        return res;
    }

    async getPartnerAccountRoles(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('PartnerAccountRole', Method.gets, query, db.PartnerAccountRole);
        if (!res) res = await db.PartnerAccountRole.getModelCollection(query);
        return res;
    }

    async getPartnerAccountRole(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('PartnerAccountRole', Method.get, query, db.PartnerAccountRole);
        if (!res) res = await db.PartnerAccountRole.getModel(query);
        return res;
    }

    async deletePartnerAccountRole(req: any) {
        let res: any = await Invoker.instance.invoke('PartnerAccountRole', Method.del, req, db.PartnerAccountRole);
        if (!res) res = await db.PartnerAccountRole.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.PartnerAccountRole.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.PartnerAccountRole.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.PartnerAccountRole.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.PartnerAccountRole.getModelById(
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
                return db.PartnerAccountRole.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.PartnerAccountRole.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.PartnerAccountRole.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

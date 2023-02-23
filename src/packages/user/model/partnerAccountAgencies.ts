const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class PartnerAccountAgencies implements IResComm {
    async createPartnerAccountAgency(req: any) {
        let res: any = await Invoker.instance.invoke('PartnerAccountAgency', Method.post, req, db.PartnerAccountAgency);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.PartnerAccountAgency.createModel(data);
        }
        return res;
    }

    async updatePartnerAccountAgency(req: any) {
        let res: any = await Invoker.instance.invoke('PartnerAccountAgency', Method.put, req, db.PartnerAccountAgency);
        if (!res) {
            const model = await this.getPartnerAccountAgency(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PartnerAccountAgency.updateModel(model, req.body);
        }
        return res;
    }

    async patchPartnerAccountAgency(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountAgency',
            Method.patch,
            req,
            db.PartnerAccountAgency
        );
        if (!res) {
            const model = await this.getPartnerAccountAgency(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PartnerAccountAgency.updateModel(model, req.body);
        }
        return res;
    }

    async getPartnerAccountAgencies(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountAgency',
            Method.gets,
            query,
            db.PartnerAccountAgency
        );
        if (!res) res = await db.PartnerAccountAgency.getModelCollection(query);
        return res;
    }

    async getPartnerAccountAgency(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountAgency',
            Method.get,
            query,
            db.PartnerAccountAgency
        );
        if (!res) res = await db.PartnerAccountAgency.getModel(query);
        return res;
    }

    async deletePartnerAccountAgency(req: any) {
        let res: any = await Invoker.instance.invoke('PartnerAccountAgency', Method.del, req, db.PartnerAccountAgency);
        if (!res) res = await db.PartnerAccountAgency.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.PartnerAccountAgency.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.PartnerAccountAgency.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.PartnerAccountAgency.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.PartnerAccountAgency.getModelById(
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
                return db.PartnerAccountAgency.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.PartnerAccountAgency.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.PartnerAccountAgency.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class PartnerAccountResumeAgencies implements IResComm {
    async createPartnerAccountResumeAgency(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountResumeAgency',
            Method.post,
            req,
            db.PartnerAccountResumeAgency
        );
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.PartnerAccountResumeAgency.createModel(data);
        }
        return res;
    }

    async updatePartnerAccountResumeAgency(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountResumeAgency',
            Method.put,
            req,
            db.PartnerAccountResumeAgency
        );
        if (!res) {
            const model = await this.getPartnerAccountResumeAgency(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PartnerAccountResumeAgency.updateModel(model, req.body);
        }
        return res;
    }

    async patchPartnerAccountResumeAgency(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountResumeAgency',
            Method.patch,
            req,
            db.PartnerAccountResumeAgency
        );
        if (!res) {
            const model = await this.getPartnerAccountResumeAgency(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PartnerAccountResumeAgency.updateModel(model, req.body);
        }
        return res;
    }

    async getPartnerAccountResumeAgencies(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountResumeAgency',
            Method.gets,
            query,
            db.PartnerAccountResumeAgency
        );
        if (!res) res = await db.PartnerAccountResumeAgency.getModelCollection(query);
        return res;
    }

    async getPartnerAccountResumeAgency(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountResumeAgency',
            Method.get,
            query,
            db.PartnerAccountResumeAgency
        );
        if (!res) res = await db.PartnerAccountResumeAgency.getModel(query);
        return res;
    }

    async deletePartnerAccountResumeAgency(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountResumeAgency',
            Method.del,
            req,
            db.PartnerAccountResumeAgency
        );
        if (!res) res = await db.PartnerAccountResumeAgency.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.PartnerAccountResumeAgency.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.PartnerAccountResumeAgency.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.PartnerAccountResumeAgency.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.PartnerAccountResumeAgency.getModelById(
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
                return db.PartnerAccountResumeAgency.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.PartnerAccountResumeAgency.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.PartnerAccountResumeAgency.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

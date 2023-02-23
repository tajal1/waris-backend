const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class PartnerAccountJobs implements IResComm {
    async createPartnerAccountJob(req: any) {
        let res: any = await Invoker.instance.invoke('PartnerAccountJob', Method.post, req, db.PartnerAccountJob);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.PartnerAccountJob.createModel(data);
        }
        return res;
    }

    async updatePartnerAccountJob(req: any) {
        let res: any = await Invoker.instance.invoke('PartnerAccountJob', Method.put, req, db.PartnerAccountJob);
        if (!res) {
            const model = await this.getPartnerAccountJob(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PartnerAccountJob.updateModel(model, req.body);
        }
        return res;
    }

    async patchPartnerAccountJob(req: any) {
        let res: any = await Invoker.instance.invoke('PartnerAccountJob', Method.patch, req, db.PartnerAccountJob);
        if (!res) {
            const model = await this.getPartnerAccountJob(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PartnerAccountJob.updateModel(model, req.body);
        }
        return res;
    }

    async getPartnerAccountJobs(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('PartnerAccountJob', Method.gets, query, db.PartnerAccountJob);
        if (!res) res = await db.PartnerAccountJob.getModelCollection(query);
        return res;
    }

    async getPartnerAccountJob(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('PartnerAccountJob', Method.get, query, db.PartnerAccountJob);
        if (!res)
            res = await db.PartnerAccountJob.getModelById(req?.params?.id, 'include' in query ? query.include : null);
        return res;
    }

    async deletePartnerAccountJob(req: any) {
        let res: any = await Invoker.instance.invoke('PartnerAccountJob', Method.del, req, db.PartnerAccountJob);
        if (!res) res = await db.PartnerAccountJob.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.PartnerAccountJob.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.PartnerAccountJob.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.PartnerAccountJob.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.PartnerAccountJob.getModelById(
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
                return db.PartnerAccountJob.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.PartnerAccountJob.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.PartnerAccountJob.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

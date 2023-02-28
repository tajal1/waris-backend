const db = require('../db/models');
const jobQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class AgencyJobProgressStages implements IResComm {
    async createAgencyJobProgressStage(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyJobProgressStage',
            Method.post,
            req,
            db.AgencyJobProgressStage
        );
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.AgencyJobProgressStage.createModel(data);
        }
        return res;
    }

    async updateAgencyJobProgressStage(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyJobProgressStage',
            Method.put,
            req,
            db.AgencyJobProgressStage
        );
        if (!res) {
            const model = await this.getAgencyJobProgressStage(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgencyJobProgressStage.updateModel(model, req.body);
        }
        return res;
    }

    async patchAgencyJobProgressStage(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyJobProgressStage',
            Method.patch,
            req,
            db.AgencyJobProgressStage
        );
        if (!res) {
            const model = await this.getAgencyJobProgressStage(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgencyJobProgressStage.updateModel(model, req.body);
        }
        return res;
    }

    async getAgencyJobProgressStages(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'AgencyJobProgressStage',
            Method.gets,
            query,
            db.AgencyJobProgressStage
        );
        if (!res) res = await db.AgencyJobProgressStage.getModelCollection(query);
        return res;
    }

    async getAgencyJobProgressStage(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'AgencyJobProgressStage',
            Method.get,
            query,
            db.AgencyJobProgressStage
        );
        if (!res)
            res = await db.AgencyJobProgressStage.getModelById(
                req?.params?.id,
                'include' in query ? query.include : null
            );
        return res;
    }

    async deleteAgencyJobProgressStage(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyJobProgressStage',
            Method.del,
            req,
            db.AgencyJobProgressStage
        );
        if (!res) res = await db.AgencyJobProgressStage.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await jobQueryParser.parse(query);
        return isCollection
            ? db.AgencyJobProgressStage.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.AgencyJobProgressStage.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.AgencyJobProgressStage.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.AgencyJobProgressStage.getModelById(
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
                return db.AgencyJobProgressStage.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.AgencyJobProgressStage.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.AgencyJobProgressStage.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

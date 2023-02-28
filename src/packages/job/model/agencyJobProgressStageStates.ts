const db = require('../db/models');
const jobQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class AgencyJobProgressStageStates implements IResComm {
    async createAgencyJobProgressStageState(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyJobProgressStageState',
            Method.post,
            req,
            db.AgencyJobProgressStageState
        );
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.AgencyJobProgressStageState.createModel(data);
        }
        return res;
    }

    async updateAgencyJobProgressStageState(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyJobProgressStageState',
            Method.put,
            req,
            db.AgencyJobProgressStageState
        );
        if (!res) {
            const model = await this.getAgencyJobProgressStageState(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgencyJobProgressStageState.updateModel(model, req.body);
        }
        return res;
    }

    async patchAgencyJobProgressStageState(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyJobProgressStageState',
            Method.patch,
            req,
            db.AgencyJobProgressStageState
        );
        if (!res) {
            const model = await this.getAgencyJobProgressStageState(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgencyJobProgressStageState.updateModel(model, req.body);
        }
        return res;
    }

    async getAgencyJobProgressStageStates(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'AgencyJobProgressStageState',
            Method.gets,
            query,
            db.AgencyJobProgressStageState
        );
        if (!res) res = await db.AgencyJobProgressStageState.getModelCollection(query);
        return res;
    }

    async getAgencyJobProgressStageState(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'AgencyJobProgressStageState',
            Method.get,
            query,
            db.AgencyJobProgressStageState
        );
        if (!res) res = await db.AgencyJobProgressStageState.getModel(query);
        return res;
    }

    async deleteAgencyJobProgressStageState(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyJobProgressStageState',
            Method.del,
            req,
            db.AgencyJobProgressStageState
        );
        if (!res) res = await db.AgencyJobProgressStageState.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await jobQueryParser.parse(query);
        return isCollection
            ? db.AgencyJobProgressStageState.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.AgencyJobProgressStageState.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.AgencyJobProgressStageState.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.AgencyJobProgressStageState.getModelById(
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
                return db.AgencyJobProgressStageState.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.AgencyJobProgressStageState.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.AgencyJobProgressStageState.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

const db = require('../db/models');
const changelogQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class AgencyChangeLogDetails implements IResComm {
    async createAgencyChangeLogDetail(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyChangeLogDetail',
            Method.post,
            req,
            db.AgencyChangeLogDetail
        );
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.AgencyChangeLogDetail.createModel(data);
        }
        return res;
    }

    async updateAgencyChangeLogDetail(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyChangeLogDetail',
            Method.put,
            req,
            db.AgencyChangeLogDetail
        );
        if (!res) {
            const model = await this.getAgencyChangeLogDetail(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgencyChangeLogDetail.updateModel(model, req.body);
        }
        return res;
    }

    async patchAgencyChangeLogDetail(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyChangeLogDetail',
            Method.patch,
            req,
            db.AgencyChangeLogDetail
        );
        if (!res) {
            const model = await this.getAgencyChangeLogDetail(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgencyChangeLogDetail.updateModel(model, req.body);
        }
        return res;
    }

    async getAgencyChangeLogDetails(req: any) {
        const query = await changelogQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'AgencyChangeLogDetail',
            Method.gets,
            query,
            db.AgencyChangeLogDetail
        );
        if (!res) res = await db.AgencyChangeLogDetail.getModelCollection(query);
        return res;
    }

    async getAgencyChangeLogDetail(req: any) {
        const query = await changelogQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'AgencyChangeLogDetail',
            Method.get,
            query,
            db.AgencyChangeLogDetail
        );
        if (!res) res = await db.AgencyChangeLogDetail.getModel(query);
        return res;
    }

    async deleteAgencyChangeLogDetail(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyChangeLogDetail',
            Method.del,
            req,
            db.AgencyChangeLogDetail
        );
        if (!res) res = await db.AgencyChangeLogDetail.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await changelogQueryParser.parse(query);
        return isCollection
            ? db.AgencyChangeLogDetail.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.AgencyChangeLogDetail.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.AgencyChangeLogDetail.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.AgencyChangeLogDetail.getModelById(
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
                return db.AgencyChangeLogDetail.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.AgencyChangeLogDetail.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.AgencyChangeLogDetail.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

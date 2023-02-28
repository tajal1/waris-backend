const db = require('../db/models');
const jobQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class AgencyJobActionSettings implements IResComm {
    async createAgencyJobActionSetting(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyJobActionSetting',
            Method.post,
            req,
            db.AgencyJobActionSetting
        );
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.AgencyJobActionSetting.createModel(data);
        }
        return res;
    }

    async updateAgencyJobActionSetting(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyJobActionSetting',
            Method.put,
            req,
            db.AgencyJobActionSetting
        );
        if (!res) {
            const model = await this.getAgencyJobActionSetting(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgencyJobActionSetting.updateModel(model, req.body);
        }
        return res;
    }

    async patchAgencyJobActionSetting(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyJobActionSetting',
            Method.patch,
            req,
            db.AgencyJobActionSetting
        );
        if (!res) {
            const model = await this.getAgencyJobActionSetting(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgencyJobActionSetting.updateModel(model, req.body);
        }
        return res;
    }

    async getAgencyJobActionSettings(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'AgencyJobActionSetting',
            Method.gets,
            query,
            db.AgencyJobActionSetting
        );
        if (!res) res = await db.AgencyJobActionSetting.getModelCollection(query);
        return res;
    }

    async getAgencyJobActionSetting(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'AgencyJobActionSetting',
            Method.get,
            query,
            db.AgencyJobActionSetting
        );
        if (!res)
            res = await db.AgencyJobActionSetting.getModelById(
                req?.params?.id,
                'include' in query ? query.include : null
            );
        return res;
    }

    async deleteAgencyJobActionSetting(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyJobActionSetting',
            Method.del,
            req,
            db.AgencyJobActionSetting
        );
        if (!res) res = await db.AgencyJobActionSetting.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await jobQueryParser.parse(query);
        return isCollection
            ? db.AgencyJobActionSetting.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.AgencyJobActionSetting.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.AgencyJobActionSetting.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.AgencyJobActionSetting.getModelById(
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
                return db.AgencyJobActionSetting.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.AgencyJobActionSetting.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.AgencyJobActionSetting.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

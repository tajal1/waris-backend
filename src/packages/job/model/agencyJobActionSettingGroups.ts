const db = require('../db/models');
const jobQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class AgencyJobActionSettingGroups implements IResComm {
    async createAgencyJobActionSettingGroup(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyJobActionSettingGroup',
            Method.post,
            req,
            db.AgencyJobActionSettingGroup
        );
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.AgencyJobActionSettingGroup.createModel(data);
        }
        return res;
    }

    async updateAgencyJobActionSettingGroup(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyJobActionSettingGroup',
            Method.put,
            req,
            db.AgencyJobActionSettingGroup
        );
        if (!res) {
            const model = await this.getAgencyJobActionSettingGroup(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgencyJobActionSettingGroup.updateModel(model, req.body);
        }
        return res;
    }

    async patchAgencyJobActionSettingGroup(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyJobActionSettingGroup',
            Method.patch,
            req,
            db.AgencyJobActionSettingGroup
        );
        if (!res) {
            const model = await this.getAgencyJobActionSettingGroup(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgencyJobActionSettingGroup.updateModel(model, req.body);
        }
        return res;
    }

    async getAgencyJobActionSettingGroups(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'AgencyJobActionSettingGroup',
            Method.gets,
            query,
            db.AgencyJobActionSettingGroup
        );
        if (!res) res = await db.AgencyJobActionSettingGroup.getModelCollection(query);
        return res;
    }

    async getAgencyJobActionSettingGroup(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'AgencyJobActionSettingGroup',
            Method.get,
            query,
            db.AgencyJobActionSettingGroup
        );
        if (!res)
            res = await db.AgencyJobActionSettingGroup.getModelById(
                req?.params?.id,
                'include' in query ? query.include : null
            );
        return res;
    }

    async deleteAgencyJobActionSettingGroup(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyJobActionSettingGroup',
            Method.del,
            req,
            db.AgencyJobActionSettingGroup
        );
        if (!res) res = await db.AgencyJobActionSettingGroup.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await jobQueryParser.parse(query);
        return isCollection
            ? db.AgencyJobActionSettingGroup.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.AgencyJobActionSettingGroup.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.AgencyJobActionSettingGroup.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.AgencyJobActionSettingGroup.getModelById(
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
                return db.AgencyJobActionSettingGroup.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.AgencyJobActionSettingGroup.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.AgencyJobActionSettingGroup.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

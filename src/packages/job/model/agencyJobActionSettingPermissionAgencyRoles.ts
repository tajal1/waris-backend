const db = require('../db/models');
const jobQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class AgencyJobActionSettingPermissionAgencyRoles implements IResComm {
    async createAgencyJobActionSettingPermissionAgencyRole(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyJobActionSettingPermissionAgencyRole',
            Method.post,
            req,
            db.AgencyJobActionSettingPermissionAgencyRole
        );
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.AgencyJobActionSettingPermissionAgencyRole.createModel(data);
        }
        return res;
    }

    async updateAgencyJobActionSettingPermissionAgencyRole(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyJobActionSettingPermissionAgencyRole',
            Method.put,
            req,
            db.AgencyJobActionSettingPermissionAgencyRole
        );
        if (!res) {
            const model = await this.getAgencyJobActionSettingPermissionAgencyRole(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgencyJobActionSettingPermissionAgencyRole.updateModel(model, req.body);
        }
        return res;
    }

    async patchAgencyJobActionSettingPermissionAgencyRole(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyJobActionSettingPermissionAgencyRole',
            Method.patch,
            req,
            db.AgencyJobActionSettingPermissionAgencyRole
        );
        if (!res) {
            const model = await this.getAgencyJobActionSettingPermissionAgencyRole(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgencyJobActionSettingPermissionAgencyRole.updateModel(model, req.body);
        }
        return res;
    }

    async getAgencyJobActionSettingPermissionAgencyRoles(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'AgencyJobActionSettingPermissionAgencyRole',
            Method.gets,
            query,
            db.AgencyJobActionSettingPermissionAgencyRole
        );
        if (!res) res = await db.AgencyJobActionSettingPermissionAgencyRole.getModelCollection(query);
        return res;
    }

    async getAgencyJobActionSettingPermissionAgencyRole(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'AgencyJobActionSettingPermissionAgencyRole',
            Method.get,
            query,
            db.AgencyJobActionSettingPermissionAgencyRole
        );
        if (!res) res = await db.AgencyJobActionSettingPermissionAgencyRole.getModel(query);
        return res;
    }

    async deleteAgencyJobActionSettingPermissionAgencyRole(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyJobActionSettingPermissionAgencyRole',
            Method.del,
            req,
            db.AgencyJobActionSettingPermissionAgencyRole
        );
        if (!res) res = await db.AgencyJobActionSettingPermissionAgencyRole.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await jobQueryParser.parse(query);
        return isCollection
            ? db.AgencyJobActionSettingPermissionAgencyRole.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.AgencyJobActionSettingPermissionAgencyRole.getModelById(
                  query?.params?.id,
                  'include' in query ? query.include : null
              )
            : db.AgencyJobActionSettingPermissionAgencyRole.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.AgencyJobActionSettingPermissionAgencyRole.getModelById(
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
                return db.AgencyJobActionSettingPermissionAgencyRole.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.AgencyJobActionSettingPermissionAgencyRole.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.AgencyJobActionSettingPermissionAgencyRole.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

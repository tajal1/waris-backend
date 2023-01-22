const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class AgencyRolePermissions implements IResComm {
    async createAgencyRolePermission(req: any) {
        let res: any = await Invoker.instance.invoke('AgencyRolePermission', Method.post, req, db.AgencyRolePermission);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.AgencyRolePermission.createModel(data);
        }
        return res;
    }

    async updateAgencyRolePermission(req: any) {
        let res: any = await Invoker.instance.invoke('AgencyRolePermission', Method.put, req, db.AgencyRolePermission);
        if (!res) {
            const model = await this.getAgencyRolePermission(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgencyRolePermission.updateModel(model, req.body);
        }
        return res;
    }

    async patchAgencyRolePermission(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyRolePermission',
            Method.patch,
            req,
            db.AgencyRolePermission
        );
        if (!res) {
            const model = await this.getAgencyRolePermission(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgencyRolePermission.updateModel(model, req.body);
        }
        return res;
    }

    async getAgencyRolePermissions(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'AgencyRolePermission',
            Method.gets,
            query,
            db.AgencyRolePermission
        );
        if (!res) res = await db.AgencyRolePermission.getModelCollection(query);
        return res;
    }

    async getAgencyRolePermission(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'AgencyRolePermission',
            Method.get,
            query,
            db.AgencyRolePermission
        );
        if (!res)
            res = await db.AgencyRolePermission.getModelById(
                req?.params?.id,
                'include' in query ? query.include : null
            );
        return res;
    }
    async deleteAgencyRolePermission(req: any) {
        let res: any = await Invoker.instance.invoke('AgencyRolePermission', Method.del, req, db.AgencyRolePermission);
        if (!res) res = await db.AgencyRolePermission.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    get(query: any, isCollection: boolean = false) {
        return isCollection
            ? db.AgencyRolePermission.getModelCollection(query)
            : db.AgencyRolePermission.getModelById(query?.params?.id, 'include' in query ? query.include : null);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.AgencyRolePermission.getModelById(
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
                return db.AgencyRolePermission.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.AgencyRolePermission.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.AgencyRolePermission.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

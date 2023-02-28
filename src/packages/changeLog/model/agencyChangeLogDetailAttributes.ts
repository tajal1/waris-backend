const db = require('../db/models');
const changelogQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class AgencyChangeLogDetailAttributes implements IResComm {
    async createAgencyChangeLogDetailAttribute(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyChangeLogDetailAttribute',
            Method.post,
            req,
            db.AgencyChangeLogDetailAttribute
        );
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.AgencyChangeLogDetailAttribute.createModel(data);
        }
        return res;
    }

    async updateAgencyChangeLogDetailAttribute(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyChangeLogDetailAttribute',
            Method.put,
            req,
            db.AgencyChangeLogDetailAttribute
        );
        if (!res) {
            const model = await this.getAgencyChangeLogDetailAttribute(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgencyChangeLogDetailAttribute.updateModel(model, req.body);
        }
        return res;
    }

    async patchAgencyChangeLogDetailAttribute(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyChangeLogDetailAttribute',
            Method.patch,
            req,
            db.AgencyChangeLogDetailAttribute
        );
        if (!res) {
            const model = await this.getAgencyChangeLogDetailAttribute(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgencyChangeLogDetailAttribute.updateModel(model, req.body);
        }
        return res;
    }

    async getAgencyChangeLogDetailAttributes(req: any) {
        const query = await changelogQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'AgencyChangeLogDetailAttribute',
            Method.gets,
            query,
            db.AgencyChangeLogDetailAttribute
        );
        if (!res) res = await db.AgencyChangeLogDetailAttribute.getModelCollection(query);
        return res;
    }

    async getAgencyChangeLogDetailAttribute(req: any) {
        const query = await changelogQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'AgencyChangeLogDetailAttribute',
            Method.get,
            query,
            db.AgencyChangeLogDetailAttribute
        );
        if (!res) res = await db.AgencyChangeLogDetailAttribute.getModel(query);
        return res;
    }

    async deleteAgencyChangeLogDetailAttribute(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyChangeLogDetailAttribute',
            Method.del,
            req,
            db.AgencyChangeLogDetailAttribute
        );
        if (!res) res = await db.AgencyChangeLogDetailAttribute.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await changelogQueryParser.parse(query);
        return isCollection
            ? db.AgencyChangeLogDetailAttribute.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.AgencyChangeLogDetailAttribute.getModelById(
                  query?.params?.id,
                  'include' in query ? query.include : null
              )
            : db.AgencyChangeLogDetailAttribute.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.AgencyChangeLogDetailAttribute.getModelById(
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
                return db.AgencyChangeLogDetailAttribute.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.AgencyChangeLogDetailAttribute.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.AgencyChangeLogDetailAttribute.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

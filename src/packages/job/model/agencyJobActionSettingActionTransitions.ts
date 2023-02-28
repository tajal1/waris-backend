const db = require('../db/models');
const jobQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class AgencyJobActionSettingActionTransitions implements IResComm {
    async createAgencyJobActionSettingActionTransition(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyJobActionSettingActionTransition',
            Method.post,
            req,
            db.AgencyJobActionSettingActionTransition
        );
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.AgencyJobActionSettingActionTransition.createModel(data);
        }
        return res;
    }

    async updateAgencyJobActionSettingActionTransition(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyJobActionSettingActionTransition',
            Method.put,
            req,
            db.AgencyJobActionSettingActionTransition
        );
        if (!res) {
            const model = await this.getAgencyJobActionSettingActionTransition(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgencyJobActionSettingActionTransition.updateModel(model, req.body);
        }
        return res;
    }

    async patchAgencyJobActionSettingActionTransition(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyJobActionSettingActionTransition',
            Method.patch,
            req,
            db.AgencyJobActionSettingActionTransition
        );
        if (!res) {
            const model = await this.getAgencyJobActionSettingActionTransition(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgencyJobActionSettingActionTransition.updateModel(model, req.body);
        }
        return res;
    }

    async getAgencyJobActionSettingActionTransitions(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'AgencyJobActionSettingActionTransition',
            Method.gets,
            query,
            db.AgencyJobActionSettingActionTransition
        );
        if (!res) res = await db.AgencyJobActionSettingActionTransition.getModelCollection(query);
        return res;
    }

    async getAgencyJobActionSettingActionTransition(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'AgencyJobActionSettingActionTransition',
            Method.get,
            query,
            db.AgencyJobActionSettingActionTransition
        );
        if (!res) res = await db.AgencyJobActionSettingActionTransition.getModel(query);
        return res;
    }

    async deleteAgencyJobActionSettingActionTransition(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyJobActionSettingActionTransition',
            Method.del,
            req,
            db.AgencyJobActionSettingActionTransition
        );
        if (!res) res = await db.AgencyJobActionSettingActionTransition.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await jobQueryParser.parse(query);
        return isCollection
            ? db.AgencyJobActionSettingActionTransition.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.AgencyJobActionSettingActionTransition.getModelById(
                  query?.params?.id,
                  'include' in query ? query.include : null
              )
            : db.AgencyJobActionSettingActionTransition.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.AgencyJobActionSettingActionTransition.getModelById(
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
                return db.AgencyJobActionSettingActionTransition.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.AgencyJobActionSettingActionTransition.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.AgencyJobActionSettingActionTransition.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

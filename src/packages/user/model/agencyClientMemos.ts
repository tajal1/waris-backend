const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class AgencyClientMemos implements IResComm {
    async createAgencyClientMemo(req: any) {
        let res: any = await Invoker.instance.invoke('AgencyClientMemo', Method.post, req, db.AgencyClientMemo);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.AgencyClientMemo.createModel(data);
        }
        return res;
    }

    async updateAgencyClientMemo(req: any) {
        let res: any = await Invoker.instance.invoke('AgencyClientMemo', Method.put, req, db.AgencyClientMemo);
        if (!res) {
            const model = await this.getAgencyClientMemo(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgencyClientMemo.updateModel(model, req.body);
        }
        return res;
    }

    async patchAgencyClientMemo(req: any) {
        let res: any = await Invoker.instance.invoke('AgencyClientMemo', Method.patch, req, db.AgencyClientMemo);
        if (!res) {
            const model = await this.getAgencyClientMemo(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgencyClientMemo.updateModel(model, req.body);
        }
        return res;
    }

    async getAgencyClientMemos(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('AgencyClientMemo', Method.gets, query, db.AgencyClientMemo);
        if (!res) res = await db.AgencyClientMemo.getModelCollection(query);
        return res;
    }

    async getAgencyClientMemo(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('AgencyClientMemo', Method.get, query, db.AgencyClientMemo);
        if (!res) res = await db.AgencyClientMemo.getModel(query);
        return res;
    }

    async deleteAgencyClientMemo(req: any) {
        let res: any = await Invoker.instance.invoke('AgencyClientMemo', Method.del, req, db.AgencyClientMemo);
        if (!res) res = await db.AgencyClientMemo.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.AgencyClientMemo.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.AgencyClientMemo.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.AgencyClientMemo.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.AgencyClientMemo.getModelById(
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
                return db.AgencyClientMemo.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.AgencyClientMemo.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.AgencyClientMemo.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

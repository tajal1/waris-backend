const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class AgencyClientContactMemos implements IResComm {
    async createAgencyClientContactMemo(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyClientContactMemo',
            Method.post,
            req,
            db.AgencyClientContactMemo
        );
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.AgencyClientContactMemo.createModel(data);
        }
        return res;
    }

    async updateAgencyClientContactMemo(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyClientContactMemo',
            Method.put,
            req,
            db.AgencyClientContactMemo
        );
        if (!res) {
            const model = await this.getAgencyClientContactMemo(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgencyClientContactMemo.updateModel(model, req.body);
        }
        return res;
    }

    async patchAgencyClientContactMemo(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyClientContactMemo',
            Method.patch,
            req,
            db.AgencyClientContactMemo
        );
        if (!res) {
            const model = await this.getAgencyClientContactMemo(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgencyClientContactMemo.updateModel(model, req.body);
        }
        return res;
    }

    async getAgencyClientContactMemos(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'AgencyClientContactMemo',
            Method.gets,
            query,
            db.AgencyClientContactMemo
        );
        if (!res) res = await db.AgencyClientContactMemo.getModelCollection(query);
        return res;
    }

    async getAgencyClientContactMemo(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'AgencyClientContactMemo',
            Method.get,
            query,
            db.AgencyClientContactMemo
        );
        if (!res) res = await db.AgencyClientContactMemo.getModel(query);
        return res;
    }

    async deleteAgencyClientContactMemo(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyClientContactMemo',
            Method.del,
            req,
            db.AgencyClientContactMemo
        );
        if (!res) res = await db.AgencyClientContactMemo.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.AgencyClientContactMemo.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.AgencyClientContactMemo.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.AgencyClientContactMemo.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.AgencyClientContactMemo.getModelById(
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
                return db.AgencyClientContactMemo.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.AgencyClientContactMemo.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.AgencyClientContactMemo.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

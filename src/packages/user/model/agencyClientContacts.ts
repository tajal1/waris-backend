const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class AgencyClientContacts implements IResComm {
    async createAgencyClientContact(req: any) {
        let res: any = await Invoker.instance.invoke('AgencyClientContact', Method.post, req, db.AgencyClientContact);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.AgencyClientContact.createModel(data);
        }
        return res;
    }

    async updateAgencyClientContact(req: any) {
        let res: any = await Invoker.instance.invoke('AgencyClientContact', Method.put, req, db.AgencyClientContact);
        if (!res) {
            const model = await this.getAgencyClientContact(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgencyClientContact.updateModel(model, req.body);
        }
        return res;
    }

    async patchAgencyClientContact(req: any) {
        let res: any = await Invoker.instance.invoke('AgencyClientContact', Method.patch, req, db.AgencyClientContact);
        if (!res) {
            const model = await this.getAgencyClientContact(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgencyClientContact.updateModel(model, req.body);
        }
        return res;
    }

    async getAgencyClientContacts(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('AgencyClientContact', Method.gets, query, db.AgencyClientContact);
        if (!res) res = await db.AgencyClientContact.getModelCollection(query);
        return res;
    }

    async getAgencyClientContact(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('AgencyClientContact', Method.get, query, db.AgencyClientContact);
        if (!res) res = await db.AgencyClientContact.getModel(query);
        return res;
    }

    async deleteAgencyClientContact(req: any) {
        let res: any = await Invoker.instance.invoke('AgencyClientContact', Method.del, req, db.AgencyClientContact);
        if (!res) res = await db.AgencyClientContact.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.AgencyClientContact.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.AgencyClientContact.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.AgencyClientContact.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.AgencyClientContact.getModelById(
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
                return db.AgencyClientContact.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.AgencyClientContact.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.AgencyClientContact.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

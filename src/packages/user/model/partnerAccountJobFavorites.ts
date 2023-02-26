const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class PartnerAccountJobFavorites implements IResComm {
    async createPartnerAccountJobFavorite(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountJobFavorite',
            Method.post,
            req,
            db.PartnerAccountJobFavorite
        );
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.PartnerAccountJobFavorite.createModel(data);
        }
        return res;
    }

    async updatePartnerAccountJobFavorite(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountJobFavorite',
            Method.put,
            req,
            db.PartnerAccountJobFavorite
        );
        if (!res) {
            const model = await this.getPartnerAccountJobFavorite(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PartnerAccountJobFavorite.updateModel(model, req.body);
        }
        return res;
    }

    async patchPartnerAccountJobFavorite(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountJobFavorite',
            Method.patch,
            req,
            db.PartnerAccountJobFavorite
        );
        if (!res) {
            const model = await this.getPartnerAccountJobFavorite(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PartnerAccountJobFavorite.updateModel(model, req.body);
        }
        return res;
    }

    async getPartnerAccountJobFavorites(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountJobFavorite',
            Method.gets,
            query,
            db.PartnerAccountJobFavorite
        );
        if (!res) res = await db.PartnerAccountJobFavorite.getModelCollection(query);
        return res;
    }

    async getPartnerAccountJobFavorite(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountJobFavorite',
            Method.get,
            query,
            db.PartnerAccountJobFavorite
        );
        if (!res) res = await db.PartnerAccountJobFavorite.getModel(query);
        return res;
    }

    async deletePartnerAccountJobFavorite(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountJobFavorite',
            Method.del,
            req,
            db.PartnerAccountJobFavorite
        );
        if (!res) res = await db.PartnerAccountJobFavorite.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.PartnerAccountJobFavorite.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.PartnerAccountJobFavorite.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.PartnerAccountJobFavorite.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.PartnerAccountJobFavorite.getModelById(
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
                return db.PartnerAccountJobFavorite.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.PartnerAccountJobFavorite.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.PartnerAccountJobFavorite.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

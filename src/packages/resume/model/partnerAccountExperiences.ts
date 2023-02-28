const db = require('../db/models');
const resumeQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class PartnerAccountExperiences implements IResComm {
    async createPartnerAccountExperience(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountExperience',
            Method.post,
            req,
            db.PartnerAccountExperience
        );
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.PartnerAccountExperience.createModel(data);
        }
        return res;
    }

    async updatePartnerAccountExperience(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountExperience',
            Method.put,
            req,
            db.PartnerAccountExperience
        );
        if (!res) {
            const model = await this.getPartnerAccountExperience(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PartnerAccountExperience.updateModel(model, req.body);
        }
        return res;
    }

    async patchPartnerAccountExperience(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountExperience',
            Method.patch,
            req,
            db.PartnerAccountExperience
        );
        if (!res) {
            const model = await this.getPartnerAccountExperience(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PartnerAccountExperience.updateModel(model, req.body);
        }
        return res;
    }

    async getPartnerAccountExperiences(req: any) {
        const query = await resumeQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountExperience',
            Method.gets,
            query,
            db.PartnerAccountExperience
        );
        if (!res) res = await db.PartnerAccountExperience.getModelCollection(query);
        return res;
    }

    async getPartnerAccountExperience(req: any) {
        const query = await resumeQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountExperience',
            Method.get,
            query,
            db.PartnerAccountExperience
        );
        if (!res)
            res = await db.PartnerAccountExperience.getModelById(
                req?.params?.id,
                'include' in query ? query.include : null
            );
        return res;
    }

    async deletePartnerAccountExperience(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountExperience',
            Method.del,
            req,
            db.PartnerAccountExperience
        );
        if (!res) res = await db.PartnerAccountExperience.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await resumeQueryParser.parse(query);
        return isCollection
            ? db.PartnerAccountExperience.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.PartnerAccountExperience.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.PartnerAccountExperience.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.PartnerAccountExperience.getModelById(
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
                return db.PartnerAccountExperience.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.PartnerAccountExperience.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.PartnerAccountExperience.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

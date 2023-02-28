const db = require('../db/models');
const resumeQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class PartnerAccountResumes implements IResComm {
    async createPartnerAccountResume(req: any) {
        let res: any = await Invoker.instance.invoke('PartnerAccountResume', Method.post, req, db.PartnerAccountResume);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.PartnerAccountResume.createModel(data);
        }
        return res;
    }

    async updatePartnerAccountResume(req: any) {
        let res: any = await Invoker.instance.invoke('PartnerAccountResume', Method.put, req, db.PartnerAccountResume);
        if (!res) {
            const model = await this.getPartnerAccountResume(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PartnerAccountResume.updateModel(model, req.body);
        }
        return res;
    }

    async patchPartnerAccountResume(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountResume',
            Method.patch,
            req,
            db.PartnerAccountResume
        );
        if (!res) {
            const model = await this.getPartnerAccountResume(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PartnerAccountResume.updateModel(model, req.body);
        }
        return res;
    }

    async getPartnerAccountResumes(req: any) {
        const query = await resumeQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountResume',
            Method.gets,
            query,
            db.PartnerAccountResume
        );
        if (!res) res = await db.PartnerAccountResume.getModelCollection(query);
        return res;
    }

    async getPartnerAccountResume(req: any) {
        const query = await resumeQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountResume',
            Method.get,
            query,
            db.PartnerAccountResume
        );
        if (!res)
            res = await db.PartnerAccountResume.getModelById(
                req?.params?.id,
                'include' in query ? query.include : null
            );
        return res;
    }

    async deletePartnerAccountResume(req: any) {
        let res: any = await Invoker.instance.invoke('PartnerAccountResume', Method.del, req, db.PartnerAccountResume);
        if (!res) res = await db.PartnerAccountResume.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await resumeQueryParser.parse(query);
        return isCollection
            ? db.PartnerAccountResume.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.PartnerAccountResume.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.PartnerAccountResume.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.PartnerAccountResume.getModelById(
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
                return db.PartnerAccountResume.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.PartnerAccountResume.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.PartnerAccountResume.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

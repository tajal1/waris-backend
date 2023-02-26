const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class EducationalDegrees implements IResComm {
    async createEducationalDegree(req: any) {
        let res: any = await Invoker.instance.invoke('EducationalDegree', Method.post, req, db.EducationalDegree);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.EducationalDegree.createModel(data);
        }
        return res;
    }

    async updateEducationalDegree(req: any) {
        let res: any = await Invoker.instance.invoke('EducationalDegree', Method.put, req, db.EducationalDegree);
        if (!res) {
            const model = await this.getEducationalDegree(req);
            if (model === null) return Promise.resolve(null);
            res = await db.EducationalDegree.updateModel(model, req.body);
        }
        return res;
    }

    async patchEducationalDegree(req: any) {
        let res: any = await Invoker.instance.invoke('EducationalDegree', Method.patch, req, db.EducationalDegree);
        if (!res) {
            const model = await this.getEducationalDegree(req);
            if (model === null) return Promise.resolve(null);
            res = await db.EducationalDegree.updateModel(model, req.body);
        }
        return res;
    }

    async getEducationalDegrees(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('EducationalDegree', Method.gets, query, db.EducationalDegree);
        if (!res) res = await db.EducationalDegree.getModelCollection(query);
        return res;
    }

    async getEducationalDegree(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('EducationalDegree', Method.get, query, db.EducationalDegree);
        if (!res)
            res = await db.EducationalDegree.getModelById(req?.params?.id, 'include' in query ? query.include : null);
        return res;
    }

    async deleteEducationalDegree(req: any) {
        let res: any = await Invoker.instance.invoke('EducationalDegree', Method.del, req, db.EducationalDegree);
        if (!res) res = await db.EducationalDegree.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.EducationalDegree.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.EducationalDegree.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.EducationalDegree.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.EducationalDegree.getModelById(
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
                return db.EducationalDegree.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.EducationalDegree.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.EducationalDegree.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

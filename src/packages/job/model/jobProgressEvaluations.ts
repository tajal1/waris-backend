const db = require('../db/models');
const jobQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class JobProgressEvaluations implements IResComm {
    async createJobProgressEvaluation(req: any) {
        let res: any = await Invoker.instance.invoke(
            'JobProgressEvaluation',
            Method.post,
            req,
            db.JobProgressEvaluation
        );
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.JobProgressEvaluation.createModel(data);
        }
        return res;
    }

    async updateJobProgressEvaluation(req: any) {
        let res: any = await Invoker.instance.invoke(
            'JobProgressEvaluation',
            Method.put,
            req,
            db.JobProgressEvaluation
        );
        if (!res) {
            const model = await this.getJobProgressEvaluation(req);
            if (model === null) return Promise.resolve(null);
            res = await db.JobProgressEvaluation.updateModel(model, req.body);
        }
        return res;
    }

    async patchJobProgressEvaluation(req: any) {
        let res: any = await Invoker.instance.invoke(
            'JobProgressEvaluation',
            Method.patch,
            req,
            db.JobProgressEvaluation
        );
        if (!res) {
            const model = await this.getJobProgressEvaluation(req);
            if (model === null) return Promise.resolve(null);
            res = await db.JobProgressEvaluation.updateModel(model, req.body);
        }
        return res;
    }

    async getJobProgressEvaluations(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'JobProgressEvaluation',
            Method.gets,
            query,
            db.JobProgressEvaluation
        );
        if (!res) res = await db.JobProgressEvaluation.getModelCollection(query);
        return res;
    }

    async getJobProgressEvaluation(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'JobProgressEvaluation',
            Method.get,
            query,
            db.JobProgressEvaluation
        );
        if (!res) res = await db.JobProgressEvaluation.getModel(query);
        return res;
    }

    async deleteJobProgressEvaluation(req: any) {
        let res: any = await Invoker.instance.invoke(
            'JobProgressEvaluation',
            Method.del,
            req,
            db.JobProgressEvaluation
        );
        if (!res) res = await db.JobProgressEvaluation.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await jobQueryParser.parse(query);
        return isCollection
            ? db.JobProgressEvaluation.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.JobProgressEvaluation.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.JobProgressEvaluation.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.JobProgressEvaluation.getModelById(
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
                return db.JobProgressEvaluation.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.JobProgressEvaluation.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.JobProgressEvaluation.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

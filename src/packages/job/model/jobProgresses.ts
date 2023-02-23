const db = require('../db/models');
const jobQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class JobProgresses implements IResComm {
    async createJobProgress(req: any) {
        let res: any = await Invoker.instance.invoke('JobProgress', Method.post, req, db.JobProgress);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.JobProgress.createModel(data);
        }
        return res;
    }

    async updateJobProgress(req: any) {
        let res: any = await Invoker.instance.invoke('JobProgress', Method.put, req, db.JobProgress);
        if (!res) {
            const model = await this.getJobProgress(req);
            if (model === null) return Promise.resolve(null);
            res = await db.JobProgress.updateModel(model, req.body);
        }
        return res;
    }

    async patchJobProgress(req: any) {
        let res: any = await Invoker.instance.invoke('JobProgress', Method.patch, req, db.JobProgress);
        if (!res) {
            const model = await this.getJobProgress(req);
            if (model === null) return Promise.resolve(null);
            res = await db.JobProgress.updateModel(model, req.body);
        }
        return res;
    }

    async getJobProgresses(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('JobProgress', Method.gets, query, db.JobProgress);
        if (!res) res = await db.JobProgress.getModelCollection(query);
        return res;
    }

    async getJobProgress(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('JobProgress', Method.get, query, db.JobProgress);
        if (!res) res = await db.JobProgress.getModelById(req?.params?.id, 'include' in query ? query.include : null);
        return res;
    }

    async deleteJobProgress(req: any) {
        let res: any = await Invoker.instance.invoke('JobProgress', Method.del, req, db.JobProgress);
        if (!res) res = await db.JobProgress.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await jobQueryParser.parse(query);
        return isCollection
            ? db.JobProgress.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.JobProgress.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.JobProgress.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.JobProgress.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.JobProgress.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.JobProgress.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.JobProgress.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

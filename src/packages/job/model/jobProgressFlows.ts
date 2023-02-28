const db = require('../db/models');
const jobQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class JobProgressFlows implements IResComm {
    async createJobProgressFlow(req: any) {
        let res: any = await Invoker.instance.invoke('JobProgressFlow', Method.post, req, db.JobProgressFlow);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.JobProgressFlow.createModel(data);
        }
        return res;
    }

    async updateJobProgressFlow(req: any) {
        let res: any = await Invoker.instance.invoke('JobProgressFlow', Method.put, req, db.JobProgressFlow);
        if (!res) {
            const model = await this.getJobProgressFlow(req);
            if (model === null) return Promise.resolve(null);
            res = await db.JobProgressFlow.updateModel(model, req.body);
        }
        return res;
    }

    async patchJobProgressFlow(req: any) {
        let res: any = await Invoker.instance.invoke('JobProgressFlow', Method.patch, req, db.JobProgressFlow);
        if (!res) {
            const model = await this.getJobProgressFlow(req);
            if (model === null) return Promise.resolve(null);
            res = await db.JobProgressFlow.updateModel(model, req.body);
        }
        return res;
    }

    async getJobProgressFlows(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('JobProgressFlow', Method.gets, query, db.JobProgressFlow);
        if (!res) res = await db.JobProgressFlow.getModelCollection(query);
        return res;
    }

    async getJobProgressFlow(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('JobProgressFlow', Method.get, query, db.JobProgressFlow);
        if (!res) res = await db.JobProgressFlow.getModel(query);
        return res;
    }

    async deleteJobProgressFlow(req: any) {
        let res: any = await Invoker.instance.invoke('JobProgressFlow', Method.del, req, db.JobProgressFlow);
        if (!res) res = await db.JobProgressFlow.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await jobQueryParser.parse(query);
        return isCollection
            ? db.JobProgressFlow.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.JobProgressFlow.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.JobProgressFlow.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.JobProgressFlow.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.JobProgressFlow.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.JobProgressFlow.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.JobProgressFlow.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

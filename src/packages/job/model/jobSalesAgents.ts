const db = require('../db/models');
const jobQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class JobSalesAgents implements IResComm {
    async createJobSalesAgent(req: any) {
        let res: any = await Invoker.instance.invoke('JobSalesAgent', Method.post, req, db.JobSalesAgent);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.JobSalesAgent.createModel(data);
        }
        return res;
    }

    async updateJobSalesAgent(req: any) {
        let res: any = await Invoker.instance.invoke('JobSalesAgent', Method.put, req, db.JobSalesAgent);
        if (!res) {
            const model = await this.getJobSalesAgent(req);
            if (model === null) return Promise.resolve(null);
            res = await db.JobSalesAgent.updateModel(model, req.body);
        }
        return res;
    }

    async patchJobSalesAgent(req: any) {
        let res: any = await Invoker.instance.invoke('JobSalesAgent', Method.patch, req, db.JobSalesAgent);
        if (!res) {
            const model = await this.getJobSalesAgent(req);
            if (model === null) return Promise.resolve(null);
            res = await db.JobSalesAgent.updateModel(model, req.body);
        }
        return res;
    }

    async getJobSalesAgents(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('JobSalesAgent', Method.gets, query, db.JobSalesAgent);
        if (!res) res = await db.JobSalesAgent.getModelCollection(query);
        return res;
    }

    async getJobSalesAgent(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('JobSalesAgent', Method.get, query, db.JobSalesAgent);
        if (!res) res = await db.JobSalesAgent.getModelById(req?.params?.id, 'include' in query ? query.include : null);
        return res;
    }

    async deleteJobSalesAgent(req: any) {
        let res: any = await Invoker.instance.invoke('JobSalesAgent', Method.del, req, db.JobSalesAgent);
        if (!res) res = await db.JobSalesAgent.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await jobQueryParser.parse(query);
        return isCollection
            ? db.JobSalesAgent.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.JobSalesAgent.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.JobSalesAgent.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.JobSalesAgent.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.JobSalesAgent.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.JobSalesAgent.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.JobSalesAgent.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

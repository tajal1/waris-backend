const db = require('../db/models');
const jobQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class JobProgressMemos implements IResComm {
    async createJobProgressMemo(req: any) {
        let res: any = await Invoker.instance.invoke('JobProgressMemo', Method.post, req, db.JobProgressMemo);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.JobProgressMemo.createModel(data);
        }
        return res;
    }

    async updateJobProgressMemo(req: any) {
        let res: any = await Invoker.instance.invoke('JobProgressMemo', Method.put, req, db.JobProgressMemo);
        if (!res) {
            const model = await this.getJobProgressMemo(req);
            if (model === null) return Promise.resolve(null);
            res = await db.JobProgressMemo.updateModel(model, req.body);
        }
        return res;
    }

    async patchJobProgressMemo(req: any) {
        let res: any = await Invoker.instance.invoke('JobProgressMemo', Method.patch, req, db.JobProgressMemo);
        if (!res) {
            const model = await this.getJobProgressMemo(req);
            if (model === null) return Promise.resolve(null);
            res = await db.JobProgressMemo.updateModel(model, req.body);
        }
        return res;
    }

    async getJobProgressMemos(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('JobProgressMemo', Method.gets, query, db.JobProgressMemo);
        if (!res) res = await db.JobProgressMemo.getModelCollection(query);
        return res;
    }

    async getJobProgressMemo(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('JobProgressMemo', Method.get, query, db.JobProgressMemo);
        if (!res) res = await db.JobProgressMemo.getModel(query);
        return res;
    }

    async deleteJobProgressMemo(req: any) {
        let res: any = await Invoker.instance.invoke('JobProgressMemo', Method.del, req, db.JobProgressMemo);
        if (!res) res = await db.JobProgressMemo.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await jobQueryParser.parse(query);
        return isCollection
            ? db.JobProgressMemo.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.JobProgressMemo.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.JobProgressMemo.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.JobProgressMemo.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.JobProgressMemo.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.JobProgressMemo.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.JobProgressMemo.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

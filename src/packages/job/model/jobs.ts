import mongoose from 'mongoose';
import {Job} from '../db/documents/models/Job';
import {IResComm} from "lib-irc";
import {Invoker, Method} from "lib-logic-injection-interface";

const mongooseJobTransform = require('lib-transform-to-mongoose-query');

export default class Jobs implements IResComm {
    public async createJob(req: any) {
        let res: any = await Invoker.instance.invoke('Job', Method.post, req, Job);
        if (!res) {
            const data = {...req.body, ...req.params};
            res = await Job.createModel(data);
        }
        return res;
    }

    public async updateJob(req: any) {
        let res: any = await Invoker.instance.invoke('Job', Method.put, req, Job);
        if (!res) {
            const model = await this.getJob(req);
            if (model === null) return Promise.resolve(null);
            res = await Job.updateModel(req?.params?._id, req?.body);
        }
        return res;
    }

    public async patchJob(req: any) {
        let res: any = await Invoker.instance.invoke('Job', Method.patch, req, Job);
        if (!res) {
            const model = await this.getJob(req);
            if (model === null) return Promise.resolve(null);
            res = await Job.updateModel(req?.params?._id, req?.body);
        }
        return res;
    }

    public async getJobs(req: any) {
        let mongooseQuery = await mongooseJobTransform.transform(req);
        const params = req?.params;
        const keys = Object.keys(params);

        if (params?._id) {
            params._id = new mongoose.Types.ObjectId(params?._id);
        }

        for (let key of keys) {
            const number = Number(params[key]);

            if (!isNaN(number)) {
                params[key] = number;
            }
        }

        if (Array.isArray(mongooseQuery)) {
            mongooseQuery.unshift({$match: params});
        } else if (typeof mongooseQuery === 'object') {
            mongooseQuery = {
                $and: [mongooseQuery, params]
            };
        }

        let res: any = await Invoker.instance.invoke('Job', Method.gets, mongooseQuery, Job);
        if (!res) res = Job.getModelCollection(mongooseQuery);
        return res;
    }

    public async getJob(req: any) {
        let mongooseQuery = await mongooseJobTransform.transform(req);
        const params = req?.params;
        const keys = Object.keys(params);

        if (params?._id) {
            params._id = new mongoose.Types.ObjectId(params?._id);
        }

        for (let key of keys) {
            const number = Number(params[key]);

            if (!isNaN(number)) {
                params[key] = number;
            }
        }

        if (Array.isArray(mongooseQuery)) {
            mongooseQuery.unshift({$match: params});
        } else if (typeof mongooseQuery === 'object') {
            mongooseQuery = {
                $and: [mongooseQuery, params]
            };
        }

        let res: any = await Invoker.instance.invoke('Job', Method.get, mongooseQuery, Job);
        if (!res) {
            res = await Job.getModelById(mongooseQuery, 'include' in mongooseQuery ? mongooseQuery.include : null);
        }
        return res;
    }

    public async deleteJob(req: any) {
        let res: any = await Invoker.instance.invoke('Job', Method.del, req, Job);
        if (!res) res = Job.deleteModel(req?.params?._id);
        return res;
    }


    /***************************************************** IRC *******************************************/
    get(query: any, isCollection: boolean = false) {
        return isCollection
            ? Job.getModelCollection(query)
            : Job.getModelById(query?.params?._id, 'include' in query ? query.include : null);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await Job.getModelById(query?.params?._id, 'include' in query ? query.include : null);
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
                return Job.createModel(query);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return Job.updateModel(query._id, data);
            case AllowedMethods.delete:
                return Job.deleteModel(query._id);
        }
    }
}

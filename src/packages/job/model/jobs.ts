import { IResComm } from 'lib-irc';
import mongoose from 'mongoose';
import { job } from '../db/documents/models/Job';
import { Invoker, Method } from 'lib-logic-injection-interface';

const mongooseJobTransform = require('lib-transform-to-mongoose-query');

export class Jobs implements IResComm {
    public async createJob(req: any) {
        const data = { ...req.body, ...req.params };
        return await job.createModel(data);
    }

    public async updateJob(req: any) {
        const model = await this.getJob(req);
        if (model === null) return Promise.resolve(null);

        return await job.updateModel(req?.params?._id, req?.body);
    }

    public async patchJob(req: any) {
        const model = await this.getJob(req);
        if (model === null) return Promise.resolve(null);
        return await job.updateModel(req?.params?._id, req?.body);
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
            mongooseQuery.unshift({ $match: params });
        } else if (typeof mongooseQuery === 'object') {
            mongooseQuery = {
                $and: [mongooseQuery, params]
            };
        }

        return await job.getModelCollection(mongooseQuery);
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
            mongooseQuery.unshift({ $match: params });
        } else if (typeof mongooseQuery === 'object') {
            mongooseQuery = {
                $and: [mongooseQuery, params]
            };
        }

        let res: any = await Invoker.instance.invoke('Job', Method.gets, mongooseQuery, job);
        if (!res) res = await job.getModelCollection(mongooseQuery);
        return res;
    }

    public async deleteJob(req: any) {
        return await job.deleteModel(req?.params?._id);
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        let mongooseQuery = await mongooseJobTransform.transform({ query });

        const params = mongooseQuery?.params;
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
            mongooseQuery.unshift({ $match: params });
        } else if (typeof mongooseQuery === 'object') {
            mongooseQuery = {
                $and: [mongooseQuery, params]
            };
        }

        return isCollection
            ? job.getModelCollection(mongooseQuery)
            : job.getModelById(mongooseQuery?.params?.id, 'include' in query ? query.include : null);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await job.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return job.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return job.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return job.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

import mongoose from 'mongoose';
import { job } from '../db/documents/models/Job';

const mongooseJobTransform = require('lib-transform-to-mongoose-query');

export class Jobs {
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

        return await job.getModel(mongooseQuery);
    }

    public async deleteJob(req: any) {
        return await job.deleteModel(req?.params?._id);
    }
}

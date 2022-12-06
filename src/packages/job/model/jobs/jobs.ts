import { job } from '../../db/documents/models/Job';

const mongoosejobQueryParser = require('lib-mongoose-query');

export class Jobs {
    public async createJob(req: any) {
        const data = { ...req.body, ...req.params };
        return await job.createJob(data);
    }

    public async updateJob(req: any) {
        const model = await this.getJob(req);
        if (model === null) return Promise.resolve(null);

        return await job.updateJob(req?.params?._id, req?.body);
    }

    public async patchJob(req: any) {
        const model = await this.getJob(req);
        if (model === null) return Promise.resolve(null);
        return await job.updateJob(req?.params?._id, req?.body);
    }

    public async getJobs(req: any) {
        let mongooseQuery = await mongoosejobQueryParser.parse(req);
        mongooseQuery = { $and: [mongooseQuery, req?.params] };
        return await job.getJobs(mongooseQuery);
    }

    public async getJob(req: any) {
        let mongooseQuery = await mongoosejobQueryParser.parse(req);
        mongooseQuery = { $and: [mongooseQuery, req?.params] };
        return await job.getJob(mongooseQuery);
    }

    public async deleteJob(req: any) {
        return await job.deleteJob(req?.params?._id);
    }
}

const db = require('../../db/models');
const jobQueryParser = require('../../queryParser/queryParser');
export class Jobs {
    public createJob(req: any) {
        const data = { ...req.body, ...req.params };
        return db.Job.createJob(data);
    }
    public async updateJob(req: any) {
        const model = await this.getJob(req);
        if (model === null) return Promise.resolve(null);
        return db.Job.updateJob(model, req.body);
    }
    public async patchJob(req: any) {
        const model = await this.getJob(req);
        if (model === null) return Promise.resolve(null);
        return db.Job.updateJob(model, req.body);
    }
    public async getJobs(req: any) {
        const query = await jobQueryParser.parse(req);
        return db.Job.getJobs(query);
    }

    public async getJob(req: any) {
        const query = await jobQueryParser.parse(req);
        return db.Job.getJobById(req?.params?.id, 'include' in query ? query.include : null);
    }

    public deleteJob(req: any) {
        return db.Job.deleteJob(req.params);
    }
}

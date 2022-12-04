const db = require('../../db/models');
const queryParser = require('../../queryParser/queryParser');
export class JobProgresses {
    public createJobProgress(req: any) {
        const data = { ...req.body, ...req.params };
        return db.JobProgress.createJobProgress(data);
    }
    public async updateJobProgress(req: any) {
        const model = await this.getJobProgress(req);
        if (model === null) return Promise.resolve(null);
        return db.JobProgress.updateJobProgress(model, req.body);
    }
    public async patchJobProgress(req: any) {
        const model = await this.getJobProgress(req);
        if (model === null) return Promise.resolve(null);
        return db.JobProgress.updateJobProgress(model, req.body);
    }
    public async getJobProgresses(req: any) {
        const query = await queryParser.parse(req);
        return db.JobProgress.getJobProgresses(query);
    }

    public async getJobProgress(req: any) {
        const query = await queryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.JobProgress.getJobProgress(query);
    }

    public deleteJobProgress(req: any) {
        return db.JobProgress.deleteJobProgress(req.params);
    }
}

const db = require('../../db/models');
const jobQueryParser = require('../../queryParser/queryParser');
export class JobProgressFlows {
    public createJobProgressFlow(req: any) {
        const data = { ...req.body, ...req.params };
        return db.JobProgressFlow.createJobProgressFlow(data);
    }
    public async updateJobProgressFlow(req: any) {
        const model = await this.getJobProgressFlow(req);
        if (model === null) return Promise.resolve(null);
        return db.JobProgressFlow.updateJobProgressFlow(model, req.body);
    }
    public async patchJobProgressFlow(req: any) {
        const model = await this.getJobProgressFlow(req);
        if (model === null) return Promise.resolve(null);
        return db.JobProgressFlow.updateJobProgressFlow(model, req.body);
    }
    public async getJobProgressFlows(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.JobProgressFlow.getJobProgressFlows(query);
    }

    public async getJobProgressFlow(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.JobProgressFlow.getJobProgressFlow(query);
    }

    public deleteJobProgressFlow(req: any) {
        return db.JobProgressFlow.deleteJobProgressFlow(req.params);
    }
}

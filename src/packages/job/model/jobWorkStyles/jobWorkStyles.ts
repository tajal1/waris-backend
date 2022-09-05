const db = require('../../db/models');
const jobQueryParser = require('../../queryParser/queryParser');
export class JobWorkStyles {
    public createJobWorkStyle(req: any) {
        const data = { ...req.body, ...req.params };
        return db.JobWorkStyle.createJobWorkStyle(data);
    }
    public async updateJobWorkStyle(req: any) {
        const model = await this.getJobWorkStyle(req);
        if (model === null) return Promise.resolve(null);
        return db.JobWorkStyle.updateJobWorkStyle(model, req.body);
    }
    public async patchJobWorkStyle(req: any) {
        const model = await this.getJobWorkStyle(req);
        if (model === null) return Promise.resolve(null);
        return db.JobWorkStyle.updateJobWorkStyle(model, req.body);
    }
    public async getJobWorkStyles(req: any) {
        const query = await jobQueryParser.parse(req);
        return db.JobWorkStyle.getJobWorkStyles(query);
    }

    public async getJobWorkStyle(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.JobWorkStyle.getJobWorkStyle(query);
    }

    public deleteJobWorkStyle(req: any) {
        return db.JobWorkStyle.deleteJobWorkStyle(req.params);
    }
}

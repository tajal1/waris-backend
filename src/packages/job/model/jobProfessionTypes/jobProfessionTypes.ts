const db = require('../../db/models');
const jobQueryParser = require('../../queryParser/queryParser');
export class JobProfessionTypes {
    public createJobProfessionType(req: any) {
        const data = { ...req.body, ...req.params };
        return db.JobProfessionType.createJobProfessionType(data);
    }
    public async updateJobProfessionType(req: any) {
        const model = await this.getJobProfessionType(req);
        if (model === null) return Promise.resolve(null);
        return db.JobProfessionType.updateJobProfessionType(model, req.body);
    }
    public async patchJobProfessionType(req: any) {
        const model = await this.getJobProfessionType(req);
        if (model === null) return Promise.resolve(null);
        return db.JobProfessionType.updateJobProfessionType(model, req.body);
    }
    public async getJobProfessionTypes(req: any) {
        const query = await jobQueryParser.parse(req);
        return db.JobProfessionType.getJobProfessionTypes(query);
    }

    public async getJobProfessionType(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.JobProfessionType.getJobProfessionType(query);
    }

    public deleteJobProfessionType(req: any) {
        return db.JobProfessionType.deleteJobProfessionType(req.params);
    }
}

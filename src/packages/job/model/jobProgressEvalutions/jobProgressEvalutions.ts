const db = require('../../db/models');
const jobQueryParser = require('../../queryParser/queryParser');
export class JobProgressEvalutions {
    public createJobProgressEvalution(req: any) {
        const data = { ...req.body, ...req.params };
        return db.JobProgressEvalution.createJobProgressEvalution(data);
    }
    public async updateJobProgressEvalution(req: any) {
        const model = await this.getJobProgressEvalution(req);
        if (model === null) return Promise.resolve(null);
        return db.JobProgressEvalution.updateJobProgressEvalution(model, req.body);
    }
    public async patchJobProgressEvalution(req: any) {
        const model = await this.getJobProgressEvalution(req);
        if (model === null) return Promise.resolve(null);
        return db.JobProgressEvalution.updateJobProgressEvalution(model, req.body);
    }
    public async getJobProgressEvalutions(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.JobProgressEvalution.getJobProgressEvalutions(query);
    }

    public async getJobProgressEvalution(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.JobProgressEvalution.getJobProgressEvalution(query);
    }

    public deleteJobProgressEvalution(req: any) {
        return db.JobProgressEvalution.deleteJobProgressEvalution(req.params);
    }
}

const db = require('../../db/models');
const jobQueryParser = require('../../queryParser/queryParser');
export class JobSalesAgents {
    public createJobSalesAgent(req: any) {
        const data = { ...req.body, ...req.params };
        return db.JobSalesAgent.createJobSalesAgent(data);
    }
    public async updateJobSalesAgent(req: any) {
        const model = await this.getJobSalesAgent(req);
        if (model === null) return Promise.resolve(null);
        return db.JobSalesAgent.updateJobSalesAgent(model, req.body);
    }
    public async patchJobSalesAgent(req: any) {
        const model = await this.getJobSalesAgent(req);
        if (model === null) return Promise.resolve(null);
        return db.JobSalesAgent.updateJobSalesAgent(model, req.body);
    }
    public async getJobSalesAgents(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.JobSalesAgent.getJobSalesAgents(query);
    }

    public async getJobSalesAgent(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.JobSalesAgent.getJobSalesAgent(query);
    }

    public deleteJobSalesAgent(req: any) {
        return db.JobSalesAgent.deleteJobSalesAgent(req.params);
    }
}

const db = require('../../db/models');
const jobQueryParser = require('../../queryParser/queryParser');
export class JobContractTypes {
    public createJobContractType(req: any) {
        const data = { ...req.body, ...req.params };
        return db.JobContractType.createJobContractType(data);
    }
    public async updateJobContractType(req: any) {
        const model = await this.getJobContractType(req);
        if (model === null) return Promise.resolve(null);
        return db.JobContractType.updateJobContractType(model, req.body);
    }
    public async patchJobContractType(req: any) {
        const model = await this.getJobContractType(req);
        if (model === null) return Promise.resolve(null);
        return db.JobContractType.updateJobContractType(model, req.body);
    }
    public async getJobContractTypes(req: any) {
        const query = await jobQueryParser.parse(req);
        return db.JobContractType.getJobContractTypes(query);
    }

    public async getJobContractType(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.JobContractType.getJobContractType(query);
    }

    public deleteJobContractType(req: any) {
        return db.JobContractType.deleteJobContractType(req.params);
    }
}

const db = require('../../db/models');
const jobQueryParser = require('../../queryParser/queryParser');
export class JobRequiredProfessionalSkills {
    public createJobRequiredProfessionalSkill(req: any) {
        const data = { ...req.body, ...req.params };
        return db.JobRequiredProfessionalSkill.createJobRequiredProfessionalSkill(data);
    }
    public async updateJobRequiredProfessionalSkill(req: any) {
        const model = await this.getJobRequiredProfessionalSkill(req);
        if (model === null) return Promise.resolve(null);
        return db.JobRequiredProfessionalSkill.updateJobRequiredProfessionalSkill(model, req.body);
    }
    public async patchJobRequiredProfessionalSkill(req: any) {
        const model = await this.getJobRequiredProfessionalSkill(req);
        if (model === null) return Promise.resolve(null);
        return db.JobRequiredProfessionalSkill.updateJobRequiredProfessionalSkill(model, req.body);
    }
    public async getJobRequiredProfessionalSkills(req: any) {
        const query = await jobQueryParser.parse(req);
        return db.JobRequiredProfessionalSkill.getJobRequiredProfessionalSkills(query);
    }

    public async getJobRequiredProfessionalSkill(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.JobRequiredProfessionalSkill.getJobRequiredProfessionalSkill(query);
    }

    public deleteJobRequiredProfessionalSkill(req: any) {
        return db.JobRequiredProfessionalSkill.deleteJobRequiredProfessionalSkill(req.params);
    }
}

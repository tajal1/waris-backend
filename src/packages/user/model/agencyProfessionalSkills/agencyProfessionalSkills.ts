const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
export class AgencyProfessionalSkills {
    public createAgencyProfessionalSkill(req: any) {
        const data = { ...req.body, ...req.params };
        return db.AgencyProfessionalSkill.createAgencyProfessionalSkill(data);
    }
    public async updateAgencyProfessionalSkill(req: any) {
        const model = await this.getAgencyProfessionalSkill(req);
        if (model === null) return Promise.resolve(null);
        return db.AgencyProfessionalSkill.updateAgencyProfessionalSkill(model, req.body);
    }
    public async patchAgencyProfessionalSkill(req: any) {
        const model = await this.getAgencyProfessionalSkill(req);
        if (model === null) return Promise.resolve(null);
        return db.AgencyProfessionalSkill.updateAgencyProfessionalSkill(model, req.body);
    }
    public async getAgencyProfessionalSkills(req: any) {
        const query = await userQueryParser.parse(req);
        return db.AgencyProfessionalSkill.getAgencyProfessionalSkills(query);
    }

    public async getAgencyProfessionalSkill(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.AgencyProfessionalSkill.getAgencyProfessionalSkill(query);
    }

    public deleteAgencyProfessionalSkill(req: any) {
        return db.AgencyProfessionalSkill.deleteAgencyProfessionalSkill(req.params);
    }
}

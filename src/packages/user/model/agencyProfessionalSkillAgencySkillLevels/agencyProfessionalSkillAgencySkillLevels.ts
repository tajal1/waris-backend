const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
export class AgencyProfessionalSkillAgencySkillLevels {
    public createAgencyProfessionalSkillAgencySkillLevel(req: any) {
        const data = { ...req.body, ...req.params };
        return db.AgencyProfessionalSkillAgencySkillLevel.createAgencyProfessionalSkillAgencySkillLevel(data);
    }
    public async updateAgencyProfessionalSkillAgencySkillLevel(req: any) {
        const model = await this.getAgencyProfessionalSkillAgencySkillLevel(req);
        if (model === null) return Promise.resolve(null);
        return db.AgencyProfessionalSkillAgencySkillLevel.updateAgencyProfessionalSkillAgencySkillLevel(
            model,
            req.body
        );
    }
    public async patchAgencyProfessionalSkillAgencySkillLevel(req: any) {
        const model = await this.getAgencyProfessionalSkillAgencySkillLevel(req);
        if (model === null) return Promise.resolve(null);
        return db.AgencyProfessionalSkillAgencySkillLevel.updateAgencyProfessionalSkillAgencySkillLevel(
            model,
            req.body
        );
    }
    public async getAgencyProfessionalSkillAgencySkillLevels(req: any) {
        const query = await userQueryParser.parse(req);
        return db.AgencyProfessionalSkillAgencySkillLevel.getAgencyProfessionalSkillAgencySkillLevels(query);
    }

    public async getAgencyProfessionalSkillAgencySkillLevel(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.AgencyProfessionalSkillAgencySkillLevel.getAgencyProfessionalSkillAgencySkillLevel(query);
    }

    public deleteAgencyProfessionalSkillAgencySkillLevel(req: any) {
        return db.AgencyProfessionalSkillAgencySkillLevel.deleteAgencyProfessionalSkillAgencySkillLevel(req.params);
    }
}

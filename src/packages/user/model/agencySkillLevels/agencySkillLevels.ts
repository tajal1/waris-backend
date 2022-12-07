const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
export class AgencySkillLevels {
    public createAgencySkillLevel(req: any) {
        const data = { ...req.body, ...req.params };
        return db.AgencySkillLevel.createAgencySkillLevel(data);
    }
    public async updateAgencySkillLevel(req: any) {
        const model = await this.getAgencySkillLevel(req);
        if (model === null) return Promise.resolve(null);
        return db.AgencySkillLevel.updateAgencySkillLevel(model, req.body);
    }
    public async patchAgencySkillLevel(req: any) {
        const model = await this.getAgencySkillLevel(req);
        if (model === null) return Promise.resolve(null);
        return db.AgencySkillLevel.updateAgencySkillLevel(model, req.body);
    }
    public async getAgencySkillLevels(req: any) {
        const query = await userQueryParser.parse(req);
        return db.AgencySkillLevel.getAgencySkillLevels(query);
    }

    public async getAgencySkillLevel(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.AgencySkillLevel.getAgencySkillLevel(query);
    }

    public deleteAgencySkillLevel(req: any) {
        return db.AgencySkillLevel.deleteAgencySkillLevel(req.params);
    }
}

const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
export class PartnerAccountProfileProfessionalSkills {
    public createPartnerAccountProfileProfessionalSkill(req: any) {
        const data = { ...req.body, ...req.params };
        return db.PartnerAccountProfileProfessionalSkill.createPartnerAccountProfileProfessionalSkill(data);
    }
    public async updatePartnerAccountProfileProfessionalSkill(req: any) {
        const model = await this.getPartnerAccountProfileProfessionalSkill(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccountProfileProfessionalSkill.updatePartnerAccountProfileProfessionalSkill(model, req.body);
    }
    public async patchPartnerAccountProfileProfessionalSkill(req: any) {
        const model = await this.getPartnerAccountProfileProfessionalSkill(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccountProfileProfessionalSkill.updatePartnerAccountProfileProfessionalSkill(model, req.body);
    }
    public async getPartnerAccountProfileProfessionalSkills(req: any) {
        const query = await userQueryParser.parse(req);
        return db.PartnerAccountProfileProfessionalSkill.getPartnerAccountProfileProfessionalSkills(query);
    }

    public async getPartnerAccountProfileProfessionalSkill(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.PartnerAccountProfileProfessionalSkill.getPartnerAccountProfileProfessionalSkill(query);
    }

    public deletePartnerAccountProfileProfessionalSkill(req: any) {
        return db.PartnerAccountProfileProfessionalSkill.deletePartnerAccountProfileProfessionalSkill(req.params);
    }
}

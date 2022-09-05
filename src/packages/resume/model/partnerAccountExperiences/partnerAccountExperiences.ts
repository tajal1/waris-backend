const db = require('../../db/models');
const resumeQueryParser = require('../../queryParser/queryParser');
export class PartnerAccountExperiences {
    public createPartnerAccountExperience(req: any) {
        const data = { ...req.body, ...req.params };
        return db.PartnerAccountExperience.createPartnerAccountExperience(data);
    }
    public async updatePartnerAccountExperience(req: any) {
        const model = await this.getPartnerAccountExperience(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccountExperience.updatePartnerAccountExperience(model, req.body);
    }
    public async patchPartnerAccountExperience(req: any) {
        const model = await this.getPartnerAccountExperience(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccountExperience.updatePartnerAccountExperience(model, req.body);
    }
    public async getPartnerAccountExperiences(req: any) {
        const query = await resumeQueryParser.parse(req);
        return db.PartnerAccountExperience.getPartnerAccountExperiences(query);
    }

    public async getPartnerAccountExperience(req: any) {
        const query = await resumeQueryParser.parse(req);
        return db.PartnerAccountExperience.getPartnerAccountExperienceById(
            req?.params?.id,
            'include' in query ? query.include : null
        );
    }

    public deletePartnerAccountExperience(req: any) {
        return db.PartnerAccountExperience.deletePartnerAccountExperience(req.params);
    }
}

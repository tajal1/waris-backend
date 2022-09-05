const db = require('../../db/models');
const queryParser = require('../../queryParser/queryParser');
export class PartnerAccountAgencyDetailedProfiles {
    public createPartnerAccountAgencyDetailedProfile(req: any) {
        const data = { ...req.body, ...req.params };
        return db.PartnerAccountAgencyDetailedProfile.createPartnerAccountAgencyDetailedProfile(data);
    }
    public async updatePartnerAccountAgencyDetailedProfile(req: any) {
        const model = await this.getPartnerAccountAgencyDetailedProfile(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccountAgencyDetailedProfile.updatePartnerAccountAgencyDetailedProfile(model, req.body);
    }
    public async patchPartnerAccountAgencyDetailedProfile(req: any) {
        const model = await this.getPartnerAccountAgencyDetailedProfile(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccountAgencyDetailedProfile.updatePartnerAccountAgencyDetailedProfile(model, req.body);
    }
    public async getPartnerAccountAgencyDetailedProfiles(req: any) {
        const query = await queryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.PartnerAccountAgencyDetailedProfile.getPartnerAccountAgencyDetailedProfiles(query);
    }

    public async getPartnerAccountAgencyDetailedProfile(req: any) {
        const query = await queryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.PartnerAccountAgencyDetailedProfile.getPartnerAccountAgencyDetailedProfile(query);
    }

    public deletePartnerAccountAgencyDetailedProfile(req: any) {
        return db.PartnerAccountAgencyDetailedProfile.deletePartnerAccountAgencyDetailedProfile(req.params);
    }
}

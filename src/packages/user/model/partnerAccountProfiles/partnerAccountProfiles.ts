const db = require('../../db/models');
const queryParser = require('../../queryParser/queryParser');
export class PartnerAccountProfiles {
    public createPartnerAccountProfile(req: any) {
        const data = { ...req.body, ...req.params };
        return db.PartnerAccountProfile.createPartnerAccountProfile(data);
    }
    public async updatePartnerAccountProfile(req: any) {
        const model = await this.getPartnerAccountProfile(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccountProfile.updatePartnerAccountProfile(model, req.body);
    }
    public async patchPartnerAccountProfile(req: any) {
        const model = await this.getPartnerAccountProfile(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccountProfile.updatePartnerAccountProfile(model, req.body);
    }
    public async getPartnerAccountProfiles(req: any) {
        const query = await queryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.PartnerAccountProfile.getPartnerAccountProfiles(query);
    }

    public async getPartnerAccountProfile(req: any) {
        const query = await queryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.PartnerAccountProfile.getPartnerAccountProfile(query);
    }

    public deletePartnerAccountProfile(req: any) {
        return db.PartnerAccountProfile.deletePartnerAccountProfile(req.params);
    }
}

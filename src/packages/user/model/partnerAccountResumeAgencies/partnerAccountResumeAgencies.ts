const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
export class PartnerAccountResumeAgencies {
    public createPartnerAccountResumeAgency(req: any) {
        const data = { ...req.body, ...req.params };
        return db.PartnerAccountResumeAgency.createPartnerAccountResumeAgency(data);
    }
    public async updatePartnerAccountResumeAgency(req: any) {
        const model = await this.getPartnerAccountResumeAgency(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccountResumeAgency.updatePartnerAccountResumeAgency(model, req.body);
    }
    public async patchPartnerAccountResumeAgency(req: any) {
        const model = await this.getPartnerAccountResumeAgency(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccountResumeAgency.updatePartnerAccountResumeAgency(model, req.body);
    }
    public async getPartnerAccountResumeAgencies(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.PartnerAccountResumeAgency.getPartnerAccountResumeAgencies(query);
    }

    public async getPartnerAccountResumeAgency(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.PartnerAccountResumeAgency.getPartnerAccountResumeAgency(query);
    }

    public deletePartnerAccountResumeAgency(req: any) {
        return db.PartnerAccountResumeAgency.deletePartnerAccountResumeAgency(req.params);
    }
}

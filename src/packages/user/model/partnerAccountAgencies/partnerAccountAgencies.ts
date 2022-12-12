const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');

export class PartnerAccountAgencies {
    public createPartnerAccountAgency(req: any) {
        const data = { ...req.body, ...req.params };
        return db.PartnerAccountAgency.createPartnerAccountAgency(data);
    }
    public async updatePartnerAccountAgency(req: any) {
        const model = await this.getPartnerAccountAgency(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccountAgency.updatePartnerAccountAgency(model, req.body);
    }
    public async patchPartnerAccountAgency(req: any) {
        const model = await this.getPartnerAccountAgency(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccountAgency.updatePartnerAccountAgency(model, req.body);
    }
    public async getPartnerAccountAgencies(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.PartnerAccountAgency.getPartnerAccountAgencies(query);
    }

    public async getPartnerAccountAgency(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.PartnerAccountAgency.getPartnerAccountAgency(query);
    }

    public deletePartnerAccountAgency(req: any) {
        return db.PartnerAccountAgency.deletePartnerAccountAgency(req.params);
    }
}

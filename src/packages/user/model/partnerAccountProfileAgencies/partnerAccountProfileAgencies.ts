const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
export class PartnerAccountProfileAgencies {
    public createPartnerAccountProfileAgency(req: any) {
        const data = { ...req.body, ...req.params };
        return db.PartnerAccountProfileAgency.createPartnerAccountProfileAgency(data);
    }
    public async updatePartnerAccountProfileAgency(req: any) {
        const model = await this.getPartnerAccountProfileAgency(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccountProfileAgency.updatePartnerAccountProfileAgency(model, req.body);
    }
    public async patchPartnerAccountProfileAgency(req: any) {
        const model = await this.getPartnerAccountProfileAgency(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccountProfileAgency.updatePartnerAccountProfileAgency(model, req.body);
    }
    public async getPartnerAccountProfileAgencies(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.PartnerAccountProfileAgency.getPartnerAccountProfileAgencies(query);
    }

    public async getPartnerAccountProfileAgency(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.PartnerAccountProfileAgency.getPartnerAccountProfileAgency(query);
    }

    public deletePartnerAccountProfileAgency(req: any) {
        return db.PartnerAccountProfileAgency.deletePartnerAccountProfileAgency(req.params);
    }
}

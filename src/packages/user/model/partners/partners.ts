const db = require('../../db/models');
const queryParser = require('../../queryParser/queryParser');
export class Partners {
    public createPartner(req: any) {
        const data = { ...req.body, ...req['params'] };
        return db.Partner.createPartner(data);
    }
    public async updatePartner(req: any) {
        let model = await this.getPartner(req);
        if (model === null) return Promise.resolve(null);
        return db.Partner.updatePartner(model, req.body);
    }
    public async patchPartner(req: any) {
        let model = await this.getPartner(req);
        if (model === null) return Promise.resolve(null);
        return db.Partner.updatePartner(model, req.body);
    }
    public async getPartners(req: any) {
        let query = await queryParser.parse(req);
        return db.Partner.getPartners(query);
    }

    public async getPartner(req: any) {
        let query = await queryParser.parse(req);
        return db.Partner.getPartnerById(req?.['params']?.['id'], 'include' in query ? query.include : null);
    }

    public deletePartner(req: any) {
        return db.Partner.deletePartner(req.params);
    }
}

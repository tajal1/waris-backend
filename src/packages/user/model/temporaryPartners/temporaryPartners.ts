const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
export class TemporaryPartners {
    public createTemporaryPartner(req: any) {
        const data = { ...req.body, ...req.params };
        return db.TemporaryPartner.createTemporaryPartner(data);
    }
    public async updateTemporaryPartner(req: any) {
        const model = await this.getTemporaryPartner(req);
        if (model === null) return Promise.resolve(null);
        return db.TemporaryPartner.updateTemporaryPartner(model, req.body);
    }
    public async patchTemporaryPartner(req: any) {
        const model = await this.getTemporaryPartner(req);
        if (model === null) return Promise.resolve(null);
        return db.TemporaryPartner.updateTemporaryPartner(model, req.body);
    }
    public async getTemporaryPartners(req: any) {
        const query = await userQueryParser.parse(req);
        return db.TemporaryPartner.getTemporaryPartners(query);
    }

    public async getTemporaryPartner(req: any) {
        const query = await userQueryParser.parse(req);
        return db.TemporaryPartner.getTemporaryPartnerById(req?.params?.id, 'include' in query ? query.include : null);
    }

    public deleteTemporaryPartner(req: any) {
        return db.TemporaryPartner.deleteTemporaryPartner(req.params);
    }
}

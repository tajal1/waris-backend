const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
export class PartnerAccountRoles {
    public createPartnerAccountRole(req: any) {
        const data = { ...req.body, ...req.params };
        return db.PartnerAccountRole.createPartnerAccountRole(data);
    }
    public async updatePartnerAccountRole(req: any) {
        const model = await this.getPartnerAccountRole(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccountRole.updatePartnerAccountRole(model, req.body);
    }
    public async patchPartnerAccountRole(req: any) {
        const model = await this.getPartnerAccountRole(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccountRole.updatePartnerAccountRole(model, req.body);
    }
    public async getPartnerAccountRoles(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.PartnerAccountRole.getPartnerAccountRoles(query);
    }

    public async getPartnerAccountRole(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.PartnerAccountRole.getPartnerAccountRole(query);
    }

    public deletePartnerAccountRole(req: any) {
        return db.PartnerAccountRole.deletePartnerAccountRole(req.params);
    }
}

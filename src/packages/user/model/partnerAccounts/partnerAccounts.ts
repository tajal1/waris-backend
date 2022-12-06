const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
export class PartnerAccounts {
    public createPartnerAccount(req: any) {
        const data = { ...req.body, ...req.params };
        return db.PartnerAccount.createPartnerAccount(data);
    }
    public async updatePartnerAccount(req: any) {
        const model = await this.getPartnerAccount(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccount.updatePartnerAccount(model, req.body);
    }
    public async patchPartnerAccount(req: any) {
        const model = await this.getPartnerAccount(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccount.updatePartnerAccount(model, req.body);
    }
    public async getPartnerAccounts(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.PartnerAccount.getPartnerAccounts(query);
    }

    public async getPartnerAccount(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.PartnerAccount.getPartnerAccount(query);
    }

    public deletePartnerAccount(req: any) {
        return db.PartnerAccount.deletePartnerAccount(req.params);
    }
}

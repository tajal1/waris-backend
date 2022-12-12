const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
export class PartnerAccountJobFavorites {
    public createPartnerAccountJobFavorite(req: any) {
        const data = { ...req.body, ...req.params };
        return db.PartnerAccountJobFavorite.createPartnerAccountJobFavorite(data);
    }
    public async updatePartnerAccountJobFavorite(req: any) {
        const model = await this.getPartnerAccountJobFavorite(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccountJobFavorite.updatePartnerAccountJobFavorite(model, req.body);
    }
    public async patchPartnerAccountJobFavorite(req: any) {
        const model = await this.getPartnerAccountJobFavorite(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccountJobFavorite.updatePartnerAccountJobFavorite(model, req.body);
    }
    public async getPartnerAccountJobFavorites(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.PartnerAccountJobFavorite.getPartnerAccountJobFavorites(query);
    }

    public async getPartnerAccountJobFavorite(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.PartnerAccountJobFavorite.getPartnerAccountJobFavorite(query);
    }

    public deletePartnerAccountJobFavorite(req: any) {
        return db.PartnerAccountJobFavorite.deletePartnerAccountJobFavorite(req.params);
    }
}

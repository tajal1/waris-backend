const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
export class PartnerAccountJobRecommendations {
    public createPartnerAccountJobRecommendation(req: any) {
        const data = { ...req.body, ...req.params };
        return db.PartnerAccountJobRecommendation.createPartnerAccountJobRecommendation(data);
    }
    public async updatePartnerAccountJobRecommendation(req: any) {
        const model = await this.getPartnerAccountJobRecommendation(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccountJobRecommendation.updatePartnerAccountJobRecommendation(model, req.body);
    }
    public async patchPartnerAccountJobRecommendation(req: any) {
        const model = await this.getPartnerAccountJobRecommendation(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccountJobRecommendation.updatePartnerAccountJobRecommendation(model, req.body);
    }
    public async getPartnerAccountJobRecommendations(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.PartnerAccountJobRecommendation.getPartnerAccountJobRecommendations(query);
    }

    public async getPartnerAccountJobRecommendation(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.PartnerAccountJobRecommendation.getPartnerAccountJobRecommendation(query);
    }

    public deletePartnerAccountJobRecommendation(req: any) {
        return db.PartnerAccountJobRecommendation.deletePartnerAccountJobRecommendation(req.params);
    }
}

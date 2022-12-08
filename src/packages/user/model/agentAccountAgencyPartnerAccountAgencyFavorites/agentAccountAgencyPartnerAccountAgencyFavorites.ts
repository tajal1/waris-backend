const db = require('../../db/models');
const queryParser = require('../../queryParser/queryParser');
export class AgentAccountAgencyPartnerAccountAgencyFavorites {
    public createAgentAccountAgencyPartnerAccountAgencyFavorite(req: any) {
        const data = { ...req.body, ...req.params };
        return db.AgentAccountAgencyPartnerAccountAgencyFavorite.createAgentAccountAgencyPartnerAccountAgencyFavorite(
            data
        );
    }
    public async updateAgentAccountAgencyPartnerAccountAgencyFavorite(req: any) {
        const model = await this.getAgentAccountAgencyPartnerAccountAgencyFavorite(req);
        if (model === null) return Promise.resolve(null);
        return db.AgentAccountAgencyPartnerAccountAgencyFavorite.updateAgentAccountAgencyPartnerAccountAgencyFavorite(
            model,
            req.body
        );
    }
    public async patchAgentAccountAgencyPartnerAccountAgencyFavorite(req: any) {
        const model = await this.getAgentAccountAgencyPartnerAccountAgencyFavorite(req);
        if (model === null) return Promise.resolve(null);
        return db.AgentAccountAgencyPartnerAccountAgencyFavorite.updateAgentAccountAgencyPartnerAccountAgencyFavorite(
            model,
            req.body
        );
    }
    public async getAgentAccountAgencyPartnerAccountAgencyFavorites(req: any) {
        const query = await queryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.AgentAccountAgencyPartnerAccountAgencyFavorite.getAgentAccountAgencyPartnerAccountAgencyFavorites(
            query
        );
    }

    public async getAgentAccountAgencyPartnerAccountAgencyFavorite(req: any) {
        const query = await queryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.AgentAccountAgencyPartnerAccountAgencyFavorite.getAgentAccountAgencyPartnerAccountAgencyFavorite(
            query
        );
    }

    public deleteAgentAccountAgencyPartnerAccountAgencyFavorite(req: any) {
        return db.AgentAccountAgencyPartnerAccountAgencyFavorite.deleteAgentAccountAgencyPartnerAccountAgencyFavorite(
            req.params
        );
    }
}

const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
export class AgentAccountProfiles {
    public createAgentAccountProfile(req: any) {
        const data = { ...req.body, ...req.params };
        return db.AgentAccountProfile.createAgentAccountProfile(data);
    }
    public async updateAgentAccountProfile(req: any) {
        const model = await this.getAgentAccountProfile(req);
        if (model === null) return Promise.resolve(null);
        return db.AgentAccountProfile.updateAgentAccountProfile(model, req.body);
    }
    public async patchAgentAccountProfile(req: any) {
        const model = await this.getAgentAccountProfile(req);
        if (model === null) return Promise.resolve(null);
        return db.AgentAccountProfile.updateAgentAccountProfile(model, req.body);
    }
    public async getAgentAccountProfiles(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.AgentAccountProfile.getAgentAccountProfiles(query);
    }

    public async getAgentAccountProfile(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.AgentAccountProfile.getAgentAccountProfile(query);
    }

    public deleteAgentAccountProfile(req: any) {
        return db.AgentAccountProfile.deleteAgentAccountProfile(req.params);
    }
}

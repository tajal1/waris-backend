const db = require('../../db/models');
const queryParser = require('../../queryParser/queryParser');
export class AgentAccountAgencies {
    public createAgentAccountAgency(req: any) {
        const data = { ...req.body, ...req['params'] };
        return db.AgentAccountAgency.createAgentAccountAgency(data);
    }
    public async updateAgentAccountAgency(req: any) {
        let model = await this.getAgentAccountAgency(req);
        if (model === null) return Promise.resolve(null);
        return db.AgentAccountAgency.updateAgentAccountAgency(model, req.body);
    }
    public async patchAgentAccountAgency(req: any) {
        let model = await this.getAgentAccountAgency(req);
        if (model === null) return Promise.resolve(null);
        return db.AgentAccountAgency.updateAgentAccountAgency(model, req.body);
    }
    public async getAgentAccountAgencies(req: any) {
        let query = await queryParser.parse(req);
        return db.AgentAccountAgency.getAgentAccountAgencies(query);
    }

    public async getAgentAccountAgency(req: any) {
        let query = await queryParser.parse(req);
        query.where = { ...query.where, ...req['params'] };
        return db.AgentAccountAgency.getAgentAccountAgency(query);
    }

    public deleteAgentAccountAgency(req: any) {
        return db.AgentAccountAgency.deleteAgentAccountAgency(req.params);
    }
}

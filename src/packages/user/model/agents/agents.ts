const db = require('../../db/models');
const queryParser = require('../../queryParser/queryParser');
export class Agents {
    public createAgent(req: any) {
        const data = { ...req.body, ...req['params'] };
        return db.Agent.createAgent(data);
    }
    public async updateAgent(req: any) {
        let model = await this.getAgent(req);
        if (model === null) return Promise.resolve(null);
        return db.Agent.updateAgent(model, req.body);
    }
    public async patchAgent(req: any) {
        let model = await this.getAgent(req);
        if (model === null) return Promise.resolve(null);
        return db.Agent.updateAgent(model, req.body);
    }
    public async getAgents(req: any) {
        let query = await queryParser.parse(req);
        return db.Agent.getAgents(query);
    }

    public async getAgent(req: any) {
        let query = await queryParser.parse(req);
        return db.Agent.getAgentById(req?.['params']?.['id'], 'include' in query ? query.include : null);
    }

    public deleteAgent(req: any) {
        return db.Agent.deleteAgent(req.params);
    }
}

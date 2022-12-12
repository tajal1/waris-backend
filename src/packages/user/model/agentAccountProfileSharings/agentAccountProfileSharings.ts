const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
export class AgentAccountProfileSharings {
    public createAgentAccountProfileSharing(req: any) {
        const data = { ...req.body, ...req.params };
        return db.AgentAccountProfileSharing.createAgentAccountProfileSharing(data);
    }
    public async updateAgentAccountProfileSharing(req: any) {
        const model = await this.getAgentAccountProfileSharing(req);
        if (model === null) return Promise.resolve(null);
        return db.AgentAccountProfileSharing.updateAgentAccountProfileSharing(model, req.body);
    }
    public async patchAgentAccountProfileSharing(req: any) {
        const model = await this.getAgentAccountProfileSharing(req);
        if (model === null) return Promise.resolve(null);
        return db.AgentAccountProfileSharing.updateAgentAccountProfileSharing(model, req.body);
    }
    public async getAgentAccountProfileSharings(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.AgentAccountProfileSharing.getAgentAccountProfileSharings(query);
    }

    public async getAgentAccountProfileSharing(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.AgentAccountProfileSharing.getAgentAccountProfileSharing(query);
    }

    public deleteAgentAccountProfileSharing(req: any) {
        return db.AgentAccountProfileSharing.deleteAgentAccountProfileSharing(req.params);
    }
}

const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
export class AgentAccounts {
    public createAgentAccount(req: any) {
        const data = { ...req.body, ...req.params };
        return db.AgentAccount.createAgentAccount(data);
    }
    public async updateAgentAccount(req: any) {
        const model = await this.getAgentAccount(req);
        if (model === null) return Promise.resolve(null);
        return db.AgentAccount.updateAgentAccount(model, req.body);
    }
    public async patchAgentAccount(req: any) {
        const model = await this.getAgentAccount(req);
        if (model === null) return Promise.resolve(null);
        return db.AgentAccount.updateAgentAccount(model, req.body);
    }
    public async getAgentAccounts(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.AgentAccount.getAgentAccounts(query);
    }

    public async getAgentAccount(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.AgentAccount.getAgentAccount(query);
    }

    public deleteAgentAccount(req: any) {
        return db.AgentAccount.deleteAgentAccount(req.params);
    }
}

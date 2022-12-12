const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
export class AgentAccountAgencyRolePermissions {
    public createAgentAccountAgencyRolePermission(req: any) {
        const data = { ...req.body, ...req.params };
        return db.AgentAccountAgencyRolePermission.createAgentAccountAgencyRolePermission(data);
    }
    public async updateAgentAccountAgencyRolePermission(req: any) {
        const model = await this.getAgentAccountAgencyRolePermission(req);
        if (model === null) return Promise.resolve(null);
        return db.AgentAccountAgencyRolePermission.updateAgentAccountAgencyRolePermission(model, req.body);
    }
    public async patchAgentAccountAgencyRolePermission(req: any) {
        const model = await this.getAgentAccountAgencyRolePermission(req);
        if (model === null) return Promise.resolve(null);
        return db.AgentAccountAgencyRolePermission.updateAgentAccountAgencyRolePermission(model, req.body);
    }
    public async getAgentAccountAgencyRolePermissions(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.AgentAccountAgencyRolePermission.getAgentAccountAgencyRolePermissions(query);
    }

    public async getAgentAccountAgencyRolePermission(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.AgentAccountAgencyRolePermission.getAgentAccountAgencyRolePermission(query);
    }

    public deleteAgentAccountAgencyRolePermission(req: any) {
        return db.AgentAccountAgencyRolePermission.deleteAgentAccountAgencyRolePermission(req.params);
    }
}

const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
export class AgencyRolePermissions {
    public createAgencyRolePermission(req: any) {
        const data = { ...req.body, ...req.params };
        return db.AgencyRolePermission.createAgencyRolePermission(data);
    }
    public async updateAgencyRolePermission(req: any) {
        const model = await this.getAgencyRolePermission(req);
        if (model === null) return Promise.resolve(null);
        return db.AgencyRolePermission.updateAgencyRolePermission(model, req.body);
    }
    public async patchAgencyRolePermission(req: any) {
        const model = await this.getAgencyRolePermission(req);
        if (model === null) return Promise.resolve(null);
        return db.AgencyRolePermission.updateAgencyRolePermission(model, req.body);
    }
    public async getAgencyRolePermissions(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.AgencyRolePermission.getAgencyRolePermissions(query);
    }

    public async getAgencyRolePermission(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.AgencyRolePermission.getAgencyRolePermission(query);
    }

    public deleteAgencyRolePermission(req: any) {
        return db.AgencyRolePermission.deleteAgencyRolePermission(req.params);
    }
}

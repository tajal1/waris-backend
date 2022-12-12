const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
export class RolePermissions {
    public createRolePermission(req: any) {
        const data = { ...req.body, ...req.params };
        return db.RolePermission.createRolePermission(data);
    }
    public async updateRolePermission(req: any) {
        const model = await this.getRolePermission(req);
        if (model === null) return Promise.resolve(null);
        return db.RolePermission.updateRolePermission(model, req.body);
    }
    public async patchRolePermission(req: any) {
        const model = await this.getRolePermission(req);
        if (model === null) return Promise.resolve(null);
        return db.RolePermission.updateRolePermission(model, req.body);
    }
    public async getRolePermissions(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.RolePermission.getRolePermissions(query);
    }

    public async getRolePermission(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.RolePermission.getRolePermission(query);
    }

    public deleteRolePermission(req: any) {
        return db.RolePermission.deleteRolePermission(req.params);
    }
}

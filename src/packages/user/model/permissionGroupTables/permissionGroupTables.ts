const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
export class PermissionGroupTables {
    public createPermissionGroupTable(req: any) {
        const data = { ...req.body, ...req.params };
        return db.PermissionGroupTable.createPermissionGroupTable(data);
    }
    public async updatePermissionGroupTable(req: any) {
        const model = await this.getPermissionGroupTable(req);
        if (model === null) return Promise.resolve(null);
        return db.PermissionGroupTable.updatePermissionGroupTable(model, req.body);
    }
    public async patchPermissionGroupTable(req: any) {
        const model = await this.getPermissionGroupTable(req);
        if (model === null) return Promise.resolve(null);
        return db.PermissionGroupTable.updatePermissionGroupTable(model, req.body);
    }
    public async getPermissionGroupTables(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.PermissionGroupTable.getPermissionGroupTables(query);
    }

    public async getPermissionGroupTable(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.PermissionGroupTable.getPermissionGroupTable(query);
    }

    public deletePermissionGroupTable(req: any) {
        return db.PermissionGroupTable.deletePermissionGroupTable(req.params);
    }
}

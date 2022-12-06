const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
export class PermissionTables {
    public createPermissionTable(req: any) {
        const data = { ...req.body, ...req.params };
        return db.PermissionTable.createPermissionTable(data);
    }
    public async updatePermissionTable(req: any) {
        const model = await this.getPermissionTable(req);
        if (model === null) return Promise.resolve(null);
        return db.PermissionTable.updatePermissionTable(model, req.body);
    }
    public async patchPermissionTable(req: any) {
        const model = await this.getPermissionTable(req);
        if (model === null) return Promise.resolve(null);
        return db.PermissionTable.updatePermissionTable(model, req.body);
    }
    public async getPermissionTables(req: any) {
        const query = await userQueryParser.parse(req);
        return db.PermissionTable.getPermissionTables(query);
    }

    public async getPermissionTable(req: any) {
        const query = await userQueryParser.parse(req);
        return db.PermissionTable.getPermissionTableById(req?.params?.id, 'include' in query ? query.include : null);
    }

    public deletePermissionTable(req: any) {
        return db.PermissionTable.deletePermissionTable(req.params);
    }
}

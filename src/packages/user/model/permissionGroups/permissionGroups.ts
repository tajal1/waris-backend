const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
export class PermissionGroups {
    public createPermissionGroup(req: any) {
        const data = { ...req.body, ...req.params };
        return db.PermissionGroup.createPermissionGroup(data);
    }
    public async updatePermissionGroup(req: any) {
        const model = await this.getPermissionGroup(req);
        if (model === null) return Promise.resolve(null);
        return db.PermissionGroup.updatePermissionGroup(model, req.body);
    }
    public async patchPermissionGroup(req: any) {
        const model = await this.getPermissionGroup(req);
        if (model === null) return Promise.resolve(null);
        return db.PermissionGroup.updatePermissionGroup(model, req.body);
    }
    public async getPermissionGroups(req: any) {
        const query = await userQueryParser.parse(req);
        return db.PermissionGroup.getPermissionGroups(query);
    }

    public async getPermissionGroup(req: any) {
        const query = await userQueryParser.parse(req);
        return db.PermissionGroup.getPermissionGroupById(req?.params?.id, 'include' in query ? query.include : null);
    }

    public deletePermissionGroup(req: any) {
        return db.PermissionGroup.deletePermissionGroup(req.params);
    }
}

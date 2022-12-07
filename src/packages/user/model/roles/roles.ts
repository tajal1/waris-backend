const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
export class Roles {
    public createRole(req: any) {
        const data = { ...req.body, ...req.params };
        return db.Role.createRole(data);
    }
    public async updateRole(req: any) {
        const model = await this.getRole(req);
        if (model === null) return Promise.resolve(null);
        return db.Role.updateRole(model, req.body);
    }
    public async patchRole(req: any) {
        const model = await this.getRole(req);
        if (model === null) return Promise.resolve(null);
        return db.Role.updateRole(model, req.body);
    }
    public async getRoles(req: any) {
        const query = await userQueryParser.parse(req);
        return db.Role.getRoles(query);
    }

    public async getRole(req: any) {
        const query = await userQueryParser.parse(req);
        return db.Role.getRoleById(req?.params?.id, 'include' in query ? query.include : null);
    }

    public deleteRole(req: any) {
        return db.Role.deleteRole(req.params);
    }
}

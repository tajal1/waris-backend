const db = require('../../db/models');
const msgQueryParser = require('../../queryParser/queryParser');
export class ThreadUsers {
    public createThreadUser(req: any) {
        const data = { ...req.body, ...req.params };
        return db.ThreadUser.createThreadUser(data);
    }
    public async updateThreadUser(req: any) {
        const model = await this.getThreadUser(req);
        if (model === null) return Promise.resolve(null);
        return db.ThreadUser.updateThreadUser(model, req.body);
    }
    public async patchThreadUser(req: any) {
        const model = await this.getThreadUser(req);
        if (model === null) return Promise.resolve(null);
        return db.ThreadUser.updateThreadUser(model, req.body);
    }
    public async getThreadUsers(req: any) {
        const query = await msgQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.ThreadUser.getThreadUsers(query);
    }

    public async getThreadUser(req: any) {
        const query = await msgQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        query.where = { ...query.where, ...req.params };
        return db.ThreadUser.getThreadUser(query);
    }

    public deleteThreadUser(req: any) {
        return db.ThreadUser.deleteThreadUser(req.params);
    }
}

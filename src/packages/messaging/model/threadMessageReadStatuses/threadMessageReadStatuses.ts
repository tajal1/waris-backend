const db = require('../../db/models');
const msgQueryParser = require('../../queryParser/queryParser');
export class ThreadMessageReadStatuses {
    public createThreadMessageReadStatus(req: any) {
        const data = { ...req.body, ...req.params };
        return db.ThreadMessageReadStatus.createThreadMessageReadStatus(data);
    }
    public async updateThreadMessageReadStatus(req: any) {
        const model = await this.getThreadMessageReadStatus(req);
        if (model === null) return Promise.resolve(null);
        return db.ThreadMessageReadStatus.updateThreadMessageReadStatus(model, req.body);
    }
    public async patchThreadMessageReadStatus(req: any) {
        const model = await this.getThreadMessageReadStatus(req);
        if (model === null) return Promise.resolve(null);
        return db.ThreadMessageReadStatus.updateThreadMessageReadStatus(model, req.body);
    }
    public async getThreadMessageReadStatuses(req: any) {
        const query = await msgQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.ThreadMessageReadStatus.getThreadMessageReadStatuses(query);
    }

    public async getThreadMessageReadStatus(req: any) {
        const query = await msgQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.ThreadMessageReadStatus.getThreadMessageReadStatus(query);
    }

    public deleteThreadMessageReadStatus(req: any) {
        return db.ThreadMessageReadStatus.deleteThreadMessageReadStatus(req.params);
    }
}

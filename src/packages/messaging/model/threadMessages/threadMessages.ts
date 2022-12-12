const db = require('../../db/models');
const msgQueryParser = require('../../queryParser/queryParser');
export class ThreadMessages {
    public createThreadMessage(req: any) {
        const data = { ...req.body, ...req.params };
        return db.ThreadMessage.createThreadMessage(data);
    }
    public async updateThreadMessage(req: any) {
        const model = await this.getThreadMessage(req);
        if (model === null) return Promise.resolve(null);
        return db.ThreadMessage.updateThreadMessage(model, req.body);
    }
    public async patchThreadMessage(req: any) {
        const model = await this.getThreadMessage(req);
        if (model === null) return Promise.resolve(null);
        return db.ThreadMessage.updateThreadMessage(model, req.body);
    }
    public async getThreadMessages(req: any) {
        const query = await msgQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.ThreadMessage.getThreadMessages(query);
    }

    public async getThreadMessage(req: any) {
        const query = await msgQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.ThreadMessage.getThreadMessage(query);
    }

    public deleteThreadMessage(req: any) {
        return db.ThreadMessage.deleteThreadMessage(req.params);
    }
}

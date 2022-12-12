const db = require('../../db/models');
const msgQueryParser = require('../../queryParser/queryParser');
export class ThreadMessageAttachments {
    public createThreadMessageAttachment(req: any) {
        const data = { ...req.body, ...req.params };
        return db.ThreadMessageAttachment.createThreadMessageAttachment(data);
    }
    public async updateThreadMessageAttachment(req: any) {
        const model = await this.getThreadMessageAttachment(req);
        if (model === null) return Promise.resolve(null);
        return db.ThreadMessageAttachment.updateThreadMessageAttachment(model, req.body);
    }
    public async patchThreadMessageAttachment(req: any) {
        const model = await this.getThreadMessageAttachment(req);
        if (model === null) return Promise.resolve(null);
        return db.ThreadMessageAttachment.updateThreadMessageAttachment(model, req.body);
    }
    public async getThreadMessageAttachments(req: any) {
        const query = await msgQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.ThreadMessageAttachment.getThreadMessageAttachments(query);
    }

    public async getThreadMessageAttachment(req: any) {
        const query = await msgQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.ThreadMessageAttachment.getThreadMessageAttachment(query);
    }

    public deleteThreadMessageAttachment(req: any) {
        return db.ThreadMessageAttachment.deleteThreadMessageAttachment(req.params);
    }
}

const db = require('../../db/models');
const msgQueryParser = require('../../queryParser/queryParser');
export class ThreadDraftAttachments {
    public createThreadDraftAttachment(req: any) {
        const data = { ...req.body, ...req.params };
        return db.ThreadDraftAttachment.createThreadDraftAttachment(data);
    }
    public async updateThreadDraftAttachment(req: any) {
        const model = await this.getThreadDraftAttachment(req);
        if (model === null) return Promise.resolve(null);
        return db.ThreadDraftAttachment.updateThreadDraftAttachment(model, req.body);
    }
    public async patchThreadDraftAttachment(req: any) {
        const model = await this.getThreadDraftAttachment(req);
        if (model === null) return Promise.resolve(null);
        return db.ThreadDraftAttachment.updateThreadDraftAttachment(model, req.body);
    }
    public async getThreadDraftAttachments(req: any) {
        const query = await msgQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.ThreadDraftAttachment.getThreadDraftAttachments(query);
    }

    public async getThreadDraftAttachment(req: any) {
        const query = await msgQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.ThreadDraftAttachment.getThreadDraftAttachment(query);
    }

    public deleteThreadDraftAttachment(req: any) {
        return db.ThreadDraftAttachment.deleteThreadDraftAttachment(req.params);
    }
}

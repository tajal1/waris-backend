const db = require('../../db/models');
const msgQueryParser = require('../../queryParser/queryParser');
export class ThreadDrafts {
    public createThreadDraft(req: any) {
        const data = { ...req.body, ...req.params };
        return db.ThreadDraft.createThreadDraft(data);
    }
    public async updateThreadDraft(req: any) {
        const model = await this.getThreadDraft(req);
        if (model === null) return Promise.resolve(null);
        return db.ThreadDraft.updateThreadDraft(model, req.body);
    }
    public async patchThreadDraft(req: any) {
        const model = await this.getThreadDraft(req);
        if (model === null) return Promise.resolve(null);
        return db.ThreadDraft.updateThreadDraft(model, req.body);
    }
    public async getThreadDrafts(req: any) {
        const query = await msgQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.ThreadDraft.getThreadDrafts(query);
    }

    public async getThreadDraft(req: any) {
        const query = await msgQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.ThreadDraft.getThreadDraft(query);
    }

    public deleteThreadDraft(req: any) {
        return db.ThreadDraft.deleteThreadDraft(req.params);
    }
}

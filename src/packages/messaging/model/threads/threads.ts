const db = require('../../db/models');
const msgQueryParser = require('../../queryParser/queryParser');
export class Threads {
    public createThread(req: any) {
        const data = { ...req.body, ...req.params };
        return db.Thread.createThread(data);
    }
    public async updateThread(req: any) {
        const model = await this.getThread(req);
        if (model === null) return Promise.resolve(null);
        return db.Thread.updateThread(model, req.body);
    }
    public async patchThread(req: any) {
        const model = await this.getThread(req);
        if (model === null) return Promise.resolve(null);
        return db.Thread.updateThread(model, req.body);
    }
    public async getThreads(req: any) {
        const query = await msgQueryParser.parse(req);
        return db.Thread.getThreads(query);
    }

    public async getThread(req: any) {
        const query = await msgQueryParser.parse(req);
        return db.Thread.getThreadById(req?.params?.id, 'include' in query ? query.include : null);
    }

    public deleteThread(req: any) {
        return db.Thread.deleteThread(req.params);
    }
}

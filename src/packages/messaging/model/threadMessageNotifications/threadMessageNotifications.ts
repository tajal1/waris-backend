const db = require('../../db/models');
const msgQueryParser = require('../../queryParser/queryParser');
export class ThreadMessageNotifications {
    public createThreadMessageNotification(req: any) {
        const data = { ...req.body, ...req.params };
        return db.ThreadMessageNotification.createThreadMessageNotification(data);
    }
    public async updateThreadMessageNotification(req: any) {
        const model = await this.getThreadMessageNotification(req);
        if (model === null) return Promise.resolve(null);
        return db.ThreadMessageNotification.updateThreadMessageNotification(model, req.body);
    }
    public async patchThreadMessageNotification(req: any) {
        const model = await this.getThreadMessageNotification(req);
        if (model === null) return Promise.resolve(null);
        return db.ThreadMessageNotification.updateThreadMessageNotification(model, req.body);
    }
    public async getThreadMessageNotifications(req: any) {
        const query = await msgQueryParser.parse(req);
        return db.ThreadMessageNotification.getThreadMessageNotifications(query);
    }

    public async getThreadMessageNotification(req: any) {
        const query = await msgQueryParser.parse(req);
        return db.ThreadMessageNotification.getThreadMessageNotificationById(
            req?.params?.id,
            'include' in query ? query.include : null
        );
    }

    public deleteThreadMessageNotification(req: any) {
        return db.ThreadMessageNotification.deleteThreadMessageNotification(req.params);
    }
}

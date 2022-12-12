const db = require('../../db/models');
const msgQueryParser = require('../../queryParser/queryParser');
export class MessageTemplateAccessRoles {
    public createMessageTemplateAccessRole(req: any) {
        const data = { ...req.body, ...req.params };
        return db.MessageTemplateAccessRole.createMessageTemplateAccessRole(data);
    }
    public async updateMessageTemplateAccessRole(req: any) {
        const model = await this.getMessageTemplateAccessRole(req);
        if (model === null) return Promise.resolve(null);
        return db.MessageTemplateAccessRole.updateMessageTemplateAccessRole(model, req.body);
    }
    public async patchMessageTemplateAccessRole(req: any) {
        const model = await this.getMessageTemplateAccessRole(req);
        if (model === null) return Promise.resolve(null);
        return db.MessageTemplateAccessRole.updateMessageTemplateAccessRole(model, req.body);
    }
    public async getMessageTemplateAccessRoles(req: any) {
        const query = await msgQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.MessageTemplateAccessRole.getMessageTemplateAccessRoles(query);
    }

    public async getMessageTemplateAccessRole(req: any) {
        const query = await msgQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.MessageTemplateAccessRole.getMessageTemplateAccessRole(query);
    }

    public deleteMessageTemplateAccessRole(req: any) {
        return db.MessageTemplateAccessRole.deleteMessageTemplateAccessRole(req.params);
    }
}

const db = require('../../db/models');
const msgQueryParser = require('../../queryParser/queryParser');
export class MessageTemplates {
    public createMessageTemplate(req: any) {
        const data = { ...req.body, ...req.params };
        return db.MessageTemplate.createMessageTemplate(data);
    }
    public async updateMessageTemplate(req: any) {
        const model = await this.getMessageTemplate(req);
        if (model === null) return Promise.resolve(null);
        return db.MessageTemplate.updateMessageTemplate(model, req.body);
    }
    public async patchMessageTemplate(req: any) {
        const model = await this.getMessageTemplate(req);
        if (model === null) return Promise.resolve(null);
        return db.MessageTemplate.updateMessageTemplate(model, req.body);
    }
    public async getMessageTemplates(req: any) {
        const query = await msgQueryParser.parse(req);
        return db.MessageTemplate.getMessageTemplates(query);
    }

    public async getMessageTemplate(req: any) {
        const query = await msgQueryParser.parse(req);
        return db.MessageTemplate.getMessageTemplateById(req?.params?.id, 'include' in query ? query.include : null);
    }

    public deleteMessageTemplate(req: any) {
        return db.MessageTemplate.deleteMessageTemplate(req.params);
    }
}

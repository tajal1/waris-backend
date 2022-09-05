const db = require('../../db/models');
const msgQueryParser = require('../../queryParser/queryParser');
export class MessageRecipientGroups {
    public createMessageRecipientGroup(req: any) {
        const data = { ...req.body, ...req.params };
        return db.MessageRecipientGroup.createMessageRecipientGroup(data);
    }
    public async updateMessageRecipientGroup(req: any) {
        const model = await this.getMessageRecipientGroup(req);
        if (model === null) return Promise.resolve(null);
        return db.MessageRecipientGroup.updateMessageRecipientGroup(model, req.body);
    }
    public async patchMessageRecipientGroup(req: any) {
        const model = await this.getMessageRecipientGroup(req);
        if (model === null) return Promise.resolve(null);
        return db.MessageRecipientGroup.updateMessageRecipientGroup(model, req.body);
    }
    public async getMessageRecipientGroups(req: any) {
        const query = await msgQueryParser.parse(req);
        return db.MessageRecipientGroup.getMessageRecipientGroups(query);
    }

    public async getMessageRecipientGroup(req: any) {
        const query = await msgQueryParser.parse(req);
        return db.MessageRecipientGroup.getMessageRecipientGroupById(
            req?.params?.id,
            'include' in query ? query.include : null
        );
    }

    public deleteMessageRecipientGroup(req: any) {
        return db.MessageRecipientGroup.deleteMessageRecipientGroup(req.params);
    }
}

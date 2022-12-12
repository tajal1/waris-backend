const db = require('../../db/models');
const msgQueryParser = require('../../queryParser/queryParser');
export class MessageRecipientGroupReceivers {
    public createMessageRecipientGroupReceiver(req: any) {
        const data = { ...req.body, ...req.params };
        return db.MessageRecipientGroupReceiver.createMessageRecipientGroupReceiver(data);
    }
    public async updateMessageRecipientGroupReceiver(req: any) {
        const model = await this.getMessageRecipientGroupReceiver(req);
        if (model === null) return Promise.resolve(null);
        return db.MessageRecipientGroupReceiver.updateMessageRecipientGroupReceiver(model, req.body);
    }
    public async patchMessageRecipientGroupReceiver(req: any) {
        const model = await this.getMessageRecipientGroupReceiver(req);
        if (model === null) return Promise.resolve(null);
        return db.MessageRecipientGroupReceiver.updateMessageRecipientGroupReceiver(model, req.body);
    }
    public async getMessageRecipientGroupReceivers(req: any) {
        const query = await msgQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.MessageRecipientGroupReceiver.getMessageRecipientGroupReceivers(query);
    }

    public async getMessageRecipientGroupReceiver(req: any) {
        const query = await msgQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.MessageRecipientGroupReceiver.getMessageRecipientGroupReceiver(query);
    }

    public deleteMessageRecipientGroupReceiver(req: any) {
        return db.MessageRecipientGroupReceiver.deleteMessageRecipientGroupReceiver(req.params);
    }
}

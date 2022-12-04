const db = require('../../db/models');
const queryParser = require('../../queryParser/queryParser');
export class Contacts {
    public createContact(req: any) {
        const data = { ...req.body, ...req.params };
        return db.Contact.createContact(data);
    }
    public async updateContact(req: any) {
        const model = await this.getContact(req);
        if (model === null) return Promise.resolve(null);
        return db.Contact.updateContact(model, req.body);
    }
    public async patchContact(req: any) {
        const model = await this.getContact(req);
        if (model === null) return Promise.resolve(null);
        return db.Contact.updateContact(model, req.body);
    }
    public async getContacts(req: any) {
        const query = await queryParser.parse(req);
        return db.Contact.getContacts(query);
    }

    public async getContact(req: any) {
        const query = await queryParser.parse(req);
        return db.Contact.getContactById(req?.params?.id, 'include' in query ? query.include : null);
    }

    public deleteContact(req: any) {
        return db.Contact.deleteContact(req.params);
    }
}

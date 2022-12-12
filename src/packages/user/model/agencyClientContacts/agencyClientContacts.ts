const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
export class AgencyClientContacts {
    public createAgencyClientContact(req: any) {
        const data = { ...req.body, ...req.params };
        return db.AgencyClientContact.createAgencyClientContact(data);
    }
    public async updateAgencyClientContact(req: any) {
        const model = await this.getAgencyClientContact(req);
        if (model === null) return Promise.resolve(null);
        return db.AgencyClientContact.updateAgencyClientContact(model, req.body);
    }
    public async patchAgencyClientContact(req: any) {
        const model = await this.getAgencyClientContact(req);
        if (model === null) return Promise.resolve(null);
        return db.AgencyClientContact.updateAgencyClientContact(model, req.body);
    }
    public async getAgencyClientContacts(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.AgencyClientContact.getAgencyClientContacts(query);
    }

    public async getAgencyClientContact(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.AgencyClientContact.getAgencyClientContact(query);
    }

    public deleteAgencyClientContact(req: any) {
        return db.AgencyClientContact.deleteAgencyClientContact(req.params);
    }
}

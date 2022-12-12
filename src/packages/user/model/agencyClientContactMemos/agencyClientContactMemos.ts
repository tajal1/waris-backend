const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
export class AgencyClientContactMemos {
    public createAgencyClientContactMemo(req: any) {
        const data = { ...req.body, ...req.params };
        return db.AgencyClientContactMemo.createAgencyClientContactMemo(data);
    }
    public async updateAgencyClientContactMemo(req: any) {
        const model = await this.getAgencyClientContactMemo(req);
        if (model === null) return Promise.resolve(null);
        return db.AgencyClientContactMemo.updateAgencyClientContactMemo(model, req.body);
    }
    public async patchAgencyClientContactMemo(req: any) {
        const model = await this.getAgencyClientContactMemo(req);
        if (model === null) return Promise.resolve(null);
        return db.AgencyClientContactMemo.updateAgencyClientContactMemo(model, req.body);
    }
    public async getAgencyClientContactMemos(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.AgencyClientContactMemo.getAgencyClientContactMemos(query);
    }

    public async getAgencyClientContactMemo(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.AgencyClientContactMemo.getAgencyClientContactMemo(query);
    }

    public deleteAgencyClientContactMemo(req: any) {
        return db.AgencyClientContactMemo.deleteAgencyClientContactMemo(req.params);
    }
}

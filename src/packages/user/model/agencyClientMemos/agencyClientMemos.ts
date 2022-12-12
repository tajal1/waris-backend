const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
export class AgencyClientMemos {
    public createAgencyClientMemo(req: any) {
        const data = { ...req.body, ...req.params };
        return db.AgencyClientMemo.createAgencyClientMemo(data);
    }
    public async updateAgencyClientMemo(req: any) {
        const model = await this.getAgencyClientMemo(req);
        if (model === null) return Promise.resolve(null);
        return db.AgencyClientMemo.updateAgencyClientMemo(model, req.body);
    }
    public async patchAgencyClientMemo(req: any) {
        const model = await this.getAgencyClientMemo(req);
        if (model === null) return Promise.resolve(null);
        return db.AgencyClientMemo.updateAgencyClientMemo(model, req.body);
    }
    public async getAgencyClientMemos(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.AgencyClientMemo.getAgencyClientMemos(query);
    }

    public async getAgencyClientMemo(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.AgencyClientMemo.getAgencyClientMemo(query);
    }

    public deleteAgencyClientMemo(req: any) {
        return db.AgencyClientMemo.deleteAgencyClientMemo(req.params);
    }
}

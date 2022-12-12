const db = require('../../db/models');
const jobQueryParser = require('../../queryParser/queryParser');
export class AgencyJobActionSettingActionTransitions {
    public createAgencyJobActionSettingActionTransition(req: any) {
        const data = { ...req.body, ...req.params };
        return db.AgencyJobActionSettingActionTransition.createAgencyJobActionSettingActionTransition(data);
    }
    public async updateAgencyJobActionSettingActionTransition(req: any) {
        const model = await this.getAgencyJobActionSettingActionTransition(req);
        if (model === null) return Promise.resolve(null);
        return db.AgencyJobActionSettingActionTransition.updateAgencyJobActionSettingActionTransition(model, req.body);
    }
    public async patchAgencyJobActionSettingActionTransition(req: any) {
        const model = await this.getAgencyJobActionSettingActionTransition(req);
        if (model === null) return Promise.resolve(null);
        return db.AgencyJobActionSettingActionTransition.updateAgencyJobActionSettingActionTransition(model, req.body);
    }
    public async getAgencyJobActionSettingActionTransitions(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.AgencyJobActionSettingActionTransition.getAgencyJobActionSettingActionTransitions(query);
    }

    public async getAgencyJobActionSettingActionTransition(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.AgencyJobActionSettingActionTransition.getAgencyJobActionSettingActionTransition(query);
    }

    public deleteAgencyJobActionSettingActionTransition(req: any) {
        return db.AgencyJobActionSettingActionTransition.deleteAgencyJobActionSettingActionTransition(req.params);
    }
}

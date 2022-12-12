const db = require('../../db/models');
const jobQueryParser = require('../../queryParser/queryParser');
export class AgencyJobProgressStageStates {
    public createAgencyJobProgressStageState(req: any) {
        const data = { ...req.body, ...req.params };
        return db.AgencyJobProgressStageState.createAgencyJobProgressStageState(data);
    }
    public async updateAgencyJobProgressStageState(req: any) {
        const model = await this.getAgencyJobProgressStageState(req);
        if (model === null) return Promise.resolve(null);
        return db.AgencyJobProgressStageState.updateAgencyJobProgressStageState(model, req.body);
    }
    public async patchAgencyJobProgressStageState(req: any) {
        const model = await this.getAgencyJobProgressStageState(req);
        if (model === null) return Promise.resolve(null);
        return db.AgencyJobProgressStageState.updateAgencyJobProgressStageState(model, req.body);
    }
    public async getAgencyJobProgressStageStates(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.AgencyJobProgressStageState.getAgencyJobProgressStageStates(query);
    }

    public async getAgencyJobProgressStageState(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.AgencyJobProgressStageState.getAgencyJobProgressStageState(query);
    }

    public deleteAgencyJobProgressStageState(req: any) {
        return db.AgencyJobProgressStageState.deleteAgencyJobProgressStageState(req.params);
    }
}

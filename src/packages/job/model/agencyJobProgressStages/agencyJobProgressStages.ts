const db = require('../../db/models');
const jobQueryParser = require('../../queryParser/queryParser');
export class AgencyJobProgressStages {
    public createAgencyJobProgressStage(req: any) {
        const data = { ...req.body, ...req.params };
        return db.AgencyJobProgressStage.createAgencyJobProgressStage(data);
    }
    public async updateAgencyJobProgressStage(req: any) {
        const model = await this.getAgencyJobProgressStage(req);
        if (model === null) return Promise.resolve(null);
        return db.AgencyJobProgressStage.updateAgencyJobProgressStage(model, req.body);
    }
    public async patchAgencyJobProgressStage(req: any) {
        const model = await this.getAgencyJobProgressStage(req);
        if (model === null) return Promise.resolve(null);
        return db.AgencyJobProgressStage.updateAgencyJobProgressStage(model, req.body);
    }
    public async getAgencyJobProgressStages(req: any) {
        const query = await jobQueryParser.parse(req);
        return db.AgencyJobProgressStage.getAgencyJobProgressStages(query);
    }

    public async getAgencyJobProgressStage(req: any) {
        const query = await jobQueryParser.parse(req);
        return db.AgencyJobProgressStage.getAgencyJobProgressStageById(
            req?.params?.id,
            'include' in query ? query.include : null
        );
    }

    public deleteAgencyJobProgressStage(req: any) {
        return db.AgencyJobProgressStage.deleteAgencyJobProgressStage(req.params);
    }
}

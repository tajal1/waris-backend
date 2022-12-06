const db = require('../../db/models');
const jobQueryParser = require('../../queryParser/queryParser');
export class AgencyJobActionSettings {
    public createAgencyJobActionSetting(req: any) {
        const data = { ...req.body, ...req.params };
        return db.AgencyJobActionSetting.createAgencyJobActionSetting(data);
    }
    public async updateAgencyJobActionSetting(req: any) {
        const model = await this.getAgencyJobActionSetting(req);
        if (model === null) return Promise.resolve(null);
        return db.AgencyJobActionSetting.updateAgencyJobActionSetting(model, req.body);
    }
    public async patchAgencyJobActionSetting(req: any) {
        const model = await this.getAgencyJobActionSetting(req);
        if (model === null) return Promise.resolve(null);
        return db.AgencyJobActionSetting.updateAgencyJobActionSetting(model, req.body);
    }
    public async getAgencyJobActionSettings(req: any) {
        const query = await jobQueryParser.parse(req);
        return db.AgencyJobActionSetting.getAgencyJobActionSettings(query);
    }

    public async getAgencyJobActionSetting(req: any) {
        const query = await jobQueryParser.parse(req);
        return db.AgencyJobActionSetting.getAgencyJobActionSettingById(
            req?.params?.id,
            'include' in query ? query.include : null
        );
    }

    public deleteAgencyJobActionSetting(req: any) {
        return db.AgencyJobActionSetting.deleteAgencyJobActionSetting(req.params);
    }
}

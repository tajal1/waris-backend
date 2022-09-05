const db = require('../../db/models');
const jobQueryParser = require('../../queryParser/queryParser');
export class AgencyJobActionSettingGroups {
    public createAgencyJobActionSettingGroup(req: any) {
        const data = { ...req.body, ...req.params };
        return db.AgencyJobActionSettingGroup.createAgencyJobActionSettingGroup(data);
    }
    public async updateAgencyJobActionSettingGroup(req: any) {
        const model = await this.getAgencyJobActionSettingGroup(req);
        if (model === null) return Promise.resolve(null);
        return db.AgencyJobActionSettingGroup.updateAgencyJobActionSettingGroup(model, req.body);
    }
    public async patchAgencyJobActionSettingGroup(req: any) {
        const model = await this.getAgencyJobActionSettingGroup(req);
        if (model === null) return Promise.resolve(null);
        return db.AgencyJobActionSettingGroup.updateAgencyJobActionSettingGroup(model, req.body);
    }
    public async getAgencyJobActionSettingGroups(req: any) {
        const query = await jobQueryParser.parse(req);
        return db.AgencyJobActionSettingGroup.getAgencyJobActionSettingGroups(query);
    }

    public async getAgencyJobActionSettingGroup(req: any) {
        const query = await jobQueryParser.parse(req);
        return db.AgencyJobActionSettingGroup.getAgencyJobActionSettingGroupById(
            req?.params?.id,
            'include' in query ? query.include : null
        );
    }

    public deleteAgencyJobActionSettingGroup(req: any) {
        return db.AgencyJobActionSettingGroup.deleteAgencyJobActionSettingGroup(req.params);
    }
}

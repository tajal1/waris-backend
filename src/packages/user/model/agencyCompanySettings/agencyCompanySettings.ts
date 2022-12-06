const { agencyCompanySetting } = require('../../db/documents/models/AgencyCompanySetting');
const mongooseuserQueryParser = require('lib-mongoose-query');

export class AgencyCompanySettings {
    public async createAgencyCompanySetting(req: any) {
        const data = { ...req.body, ...req.params };
        return agencyCompanySetting.createAgencyCompanySetting(data);
    }

    public async updateAgencyCompanySetting(req: any) {
        const model = await this.getAgencyCompanySetting(req);
        if (model === null) return Promise.resolve(null);
        return agencyCompanySetting.updateAgencyCompanySetting(req?.params?._id, req?.body);
    }

    public async patchAgencyCompanySetting(req: any) {
        const model = await this.getAgencyCompanySetting(req);
        if (model === null) return Promise.resolve(null);
        return agencyCompanySetting.updateAgencyCompanySetting(req?.params?._id, req?.body);
    }

    public async getAgencyCompanySettings(req: any) {
        let mongooseQuery = await mongooseuserQueryParser.parse(req);
        mongooseQuery = { $and: [mongooseQuery, req?.params] };
        return agencyCompanySetting.getAgencyCompanySettings(mongooseQuery);
    }

    public async getAgencyCompanySetting(req: any) {
        let mongooseQuery = await mongooseuserQueryParser.parse(req);
        mongooseQuery = { $and: [mongooseQuery, req?.params] };
        return agencyCompanySetting.getAgencyCompanySetting(mongooseQuery);
    }

    public async deleteAgencyCompanySetting(req: any) {
        return agencyCompanySetting.deleteAgencyCompanySetting(req?.params?._id, req?.body);
    }
}

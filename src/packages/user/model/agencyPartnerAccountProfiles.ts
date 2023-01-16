import { agencyPartnerAccountProfile } from '../db/documents/models/AgencyPartnerAccountProfile';

const userQueryParser = require('../queryParser/queryParser');
const mongooseAgencyPartnerAccountProfileQueryParser = require('lib-mongoose-query');
const mongooseAgencyPartnerAccountProfileTransform = require('lib-transform-to-mongoose-query');

export class AgencyPartnerAccountProfiles {
    public async createAgencyPartnerAccountProfile(req: any) {
        const data = { ...req.body, ...req.params };
        return await agencyPartnerAccountProfile.createAgencyPartnerAccountProfile(data);
    }

    public async updateAgencyPartnerAccountProfile(req: any) {
        const model = await this.getAgencyPartnerAccountProfile(req);
        if (model === null) return Promise.resolve(null);
        return await agencyPartnerAccountProfile.updateAgencyPartnerAccountProfile(req?.params?._id, req?.body);
    }

    public async patchAgencyPartnerAccountProfile(req: any) {
        const model = await this.getAgencyPartnerAccountProfile(req);
        if (model === null) return Promise.resolve(null);
        return await agencyPartnerAccountProfile.updateAgencyPartnerAccountProfile(req?.params?._id, req?.body);
    }

    public async getAgencyPartnerAccountProfiles(req: any) {
        if ('include' in req.query) {
            const noSqlModels = {
                partneraccountbasicprofiles: (query: any) =>
                    agencyPartnerAccountProfile.getAgencyPartnerAccountProfiles(query)
            };
            const mongooseQuery = await mongooseAgencyPartnerAccountProfileTransform.transform(req, noSqlModels);
            return await mongooseQuery.modelFunction(mongooseQuery.modelInclude);
        } else {
            let mongooseQuery = await mongooseAgencyPartnerAccountProfileQueryParser.parse(req);
            mongooseQuery = { $and: [mongooseQuery, req?.params] };
            return await agencyPartnerAccountProfile.getAgencyPartnerAccountProfiles(mongooseQuery);
        }
    }

    public async getAgencyPartnerAccountProfile(req: any) {
        const query = await userQueryParser.parse(req);
        let mongooseQuery = await mongooseAgencyPartnerAccountProfileQueryParser.parse(query);
        mongooseQuery = { $and: [mongooseQuery, req?.params] };
        return await agencyPartnerAccountProfile.getAgencyPartnerAccountProfile(mongooseQuery);
    }

    public async deleteAgencyPartnerAccountProfile(req: any) {
        return await agencyPartnerAccountProfile.deleteAgencyPartnerAccountProfile(req?.params?._id);
    }
}

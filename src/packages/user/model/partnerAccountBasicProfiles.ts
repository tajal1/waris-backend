import { partnerAccountBasicProfile } from '../db/documents/models/PartnerAccountBasicProfile';

const userQueryParser = require('../queryParser/queryParser');
const mongoosePartnerAccountBasicProfileQueryParser = require('lib-mongoose-query');
const mongoosePartnerAccountBasicProfileTransform = require('lib-transform-to-mongoose-query');

export class PartnerAccountBasicProfiles {
    public async createPartnerAccountBasicProfile(req: any) {
        const data = { ...req.body, ...req.params };
        return await partnerAccountBasicProfile.createPartnerAccountBasicProfile(data);
    }

    public async updatePartnerAccountBasicProfile(req: any) {
        const model = await this.getPartnerAccountBasicProfile(req);
        if (model === null) return Promise.resolve(null);
        return await partnerAccountBasicProfile.updatePartnerAccountBasicProfile(req?.params?._id, req?.body);
    }

    public async patchPartnerAccountBasicProfile(req: any) {
        const model = await this.getPartnerAccountBasicProfile(req);
        if (model === null) return Promise.resolve(null);
        return await partnerAccountBasicProfile.updatePartnerAccountBasicProfile(req?.params?._id, req?.body);
    }

    public async getPartnerAccountBasicProfiles(req: any) {
        if ('include' in req.query) {
            const noSqlModels = {
                agencypartneraccountprofiles: (query: any) =>
                    partnerAccountBasicProfile.getPartnerAccountBasicProfiles(query)
            };
            const mongooseQuery = await mongoosePartnerAccountBasicProfileTransform.transform(req, noSqlModels);
            return await mongooseQuery.modelFunction(mongooseQuery.modelInclude);
        } else {
            let mongooseQuery = await mongoosePartnerAccountBasicProfileQueryParser.parse(req);
            mongooseQuery = { $and: [mongooseQuery, req?.params] };
            return await partnerAccountBasicProfile.getPartnerAccountBasicProfiles(mongooseQuery);
        }
    }

    public async getPartnerAccountBasicProfile(req: any) {
        const query = await userQueryParser.parse(req);
        let mongooseQuery = await mongoosePartnerAccountBasicProfileQueryParser.parse(query);
        mongooseQuery = { $and: [mongooseQuery, req?.params] };
        return await partnerAccountBasicProfile.getPartnerAccountBasicProfile(mongooseQuery);
    }

    public async deletePartnerAccountBasicProfile(req: any) {
        return await partnerAccountBasicProfile.deletePartnerAccountBasicProfile(req?.params?._id);
    }
}

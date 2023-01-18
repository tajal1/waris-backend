import { partnerBasicProfile } from '../db/documents/models/PartnerBasicProfile';

const userQueryParser = require('../queryParser/queryParser');
const mongoosePartnerBasicProfileQueryParser = require('lib-mongoose-query');
const mongoosePartnerBasicProfileTransform = require('lib-transform-to-mongoose-query');

export class PartnerBasicProfiles {
    public async createPartnerBasicProfile(req: any) {
        const data = { ...req.body, ...req.params };
        return await partnerBasicProfile.createPartnerBasicProfile(data);
    }

    public async updatePartnerBasicProfile(req: any) {
        const model = await this.getPartnerBasicProfile(req);
        if (model === null) return Promise.resolve(null);
        return await partnerBasicProfile.updatePartnerBasicProfile(req?.params?._id, req?.body);
    }

    public async patchPartnerBasicProfile(req: any) {
        const model = await this.getPartnerBasicProfile(req);
        if (model === null) return Promise.resolve(null);
        return await partnerBasicProfile.updatePartnerBasicProfile(req?.params?._id, req?.body);
    }

    public async getPartnerBasicProfiles(req: any) {
        if ('include' in req.query) {
            const noSqlModels = {
                agencypartneraccountprofiles: (query: any) => partnerBasicProfile.getPartnerBasicProfiles(query)
            };
            const mongooseQuery = await mongoosePartnerBasicProfileTransform.transform(req, noSqlModels);
            return await mongooseQuery.modelFunction(mongooseQuery.modelInclude);
        } else {
            let mongooseQuery = await mongoosePartnerBasicProfileQueryParser.parse(req);
            mongooseQuery = { $and: [mongooseQuery, req?.params] };
            return await partnerBasicProfile.getPartnerBasicProfiles(mongooseQuery);
        }
    }

    public async getPartnerBasicProfile(req: any) {
        const query = await userQueryParser.parse(req);
        let mongooseQuery = await mongoosePartnerBasicProfileQueryParser.parse(query);
        mongooseQuery = { $and: [mongooseQuery, req?.params] };
        return await partnerBasicProfile.getPartnerBasicProfile(mongooseQuery);
    }

    public async deletePartnerBasicProfile(req: any) {
        return await partnerBasicProfile.deletePartnerBasicProfile(req?.params?._id);
    }
}

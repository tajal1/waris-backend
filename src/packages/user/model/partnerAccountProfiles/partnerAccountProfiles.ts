const { partnerAccountProfile } = require('../../db/documents/models/PartnerAccountProfile');
const mongooseuserQueryParser = require('lib-mongoose-query');

export class PartnerAccountProfiles {
    public createPartnerAccountProfile(req: any) {
        const data = { ...req.body, ...req.params };
        return partnerAccountProfile.createPartnerAccountProfile(data);
    }

    public async updatePartnerAccountProfile(req: any) {
        const model = await this.getPartnerAccountProfile(req);
        if (model === null) return Promise.resolve(null);
        return partnerAccountProfile.updatePartnerAccountProfile(req?.params?._id, req?.body);
    }

    public async patchPartnerAccountProfile(req: any) {
        const model = await this.getPartnerAccountProfile(req);
        if (model === null) return Promise.resolve(null);
        return partnerAccountProfile.updatePartnerAccountProfile(req?.params?._id, req?.body);
    }

    public async getPartnerAccountProfiles(req: any) {
        let mongooseQuery = await mongooseuserQueryParser.parse(req);
        // mongooseQuery = { $and: [mongooseQuery, req?.params] };
        let include = req.query.include ? JSON.parse(req.query.include) : [{ model: '', where: {} }];
        mongooseQuery = include[0].where;
        let partnerAccountId = req.params.partnerAccountId;
        console.log('mongooseQuery----2-', mongooseQuery);
        return partnerAccountProfile.getPartnerAccountProfiles(mongooseQuery, include[0].model, partnerAccountId);
    }

    public async getPartnerAccountProfile(req: any) {
        // let mongooseQuery = await mongooseuserQueryParser.parse(req);
        // mongooseQuery = { $and: [mongooseQuery, req?.params] };
        let partnerAccountId = req.params?.partnerAccountId;
        let _id = req.params?._id;
        let document = req.query.document;

        return partnerAccountProfile.getPartnerAccountProfile(partnerAccountId, _id, document);
    }

    public deletePartnerAccountProfile(req: any) {
        return partnerAccountProfile.deletePartnerAccountProfile(req?.params?._id, req.query.document);
    }
}

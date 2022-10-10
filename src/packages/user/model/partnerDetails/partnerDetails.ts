import {partnerDetail} from './../../db/documents/models/PartnerDetail';
import {AgencySchemas} from "../../../dynamicAttributeSchema/model/agencySchemas/agencySchemas";
const mongooseQueryParser = require('lib-mongoose-query');

export class PartnerDetails {
    public async createPartnerDetail(req: any) {
        let agencySchemas = new AgencySchemas();
        const data = {...req.body, ...req.params};
        await agencySchemas.validateAgencySchema(req, data, "PartnerDetailsDocSchema")

        return await partnerDetail.createPartnerDetail(data);

    }
    public async updatePartnerDetail(req: any) {
        const model = await this.getPartnerDetail(req);
        if (model === null) return Promise.resolve(null);

        return await partnerDetail.updatePartnerDetail(req?.params?.id, req?.body);
    }
    public async patchPartnerDetail(req: any) {
        const model = await this.getPartnerDetail(req);
        if (model === null) return Promise.resolve(null);

        return await partnerDetail.updatePartnerDetail(req?.params?.id, req?.body);
    }
    public async getPartnerDetails(req: any) {
        const query = await mongooseQueryParser.parse(req);
        return await partnerDetail.getPartnerDetails(query);
    }

    public async getPartnerDetail(req: any) {
        const query = await mongooseQueryParser.parse(req);
        return await partnerDetail.getPartnerDetail(query);
    }

    public async deletePartnerDetail(req: any) {
        return await partnerDetail.deletePartnerDetail(req?.params?.id);
    }
}

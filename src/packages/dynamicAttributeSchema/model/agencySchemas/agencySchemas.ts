import { agencySchemas } from '../../db/model/AgencySchema';
const mongooseQueryParser = require('mongooseQueryParser');

export class AgencySchemas {
    public async createAgencySchema(req: any) {
        const data = { ...req.body, ...req.params };
        return await agencySchemas.createAgencySchema(data);
    }

    public async updateAgencySchema(req: any) {
        const model = await this.getAgencySchema(req);
        if (model === null) return Promise.resolve(null);

        return await agencySchemas.updateAgencySchema(req?.params?.id, req?.body);
    }

    public async patchAgencySchema(req: any) {
        const model = await this.getAgencySchema(req);
        if (model === null) return Promise.resolve(null);
        return await agencySchemas.updateAgencySchema(req?.params?.id, req?.body);
    }

    public async getAgencySchemas(req: any) {
        const query = await mongooseQueryParser.parse(req);
        return await agencySchemas.getAgencySchemas(query);
    }

    public async getAgencySchema(req: any) {
        const query = await mongooseQueryParser.parse(req);
        return await agencySchemas.getAgencySchema(query);
    }

    public async deleteAgencySchema(req: any) {
        return await agencySchemas.deleteAgencySchema(req?.params?.id);
    }
}

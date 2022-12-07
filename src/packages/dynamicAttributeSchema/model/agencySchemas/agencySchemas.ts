import { agencySchemas } from '../../db/model/AgencySchema';

const mongooseQueryParser = require('lib-mongoose-query');

export class AgencySchemas {
    public async createAgencySchema(req: any) {
        const data = { ...req.body, ...req.params };
        return await agencySchemas.createAgencySchema(data);
    }

    public async updateAgencySchema(req: any) {
        const model = await this.getAgencySchema(req);
        if (model === null) return Promise.resolve(null);

        return await agencySchemas.updateAgencySchema(req?.params?._id, req?.body);
    }

    public async patchAgencySchema(req: any) {
        const model = await this.getAgencySchema(req);
        if (model === null) return Promise.resolve(null);
        return await agencySchemas.updateAgencySchema(req?.params?._id, req?.body);
    }

    public async getAgencySchemas(req: any) {
        let mongooseQuery = await mongooseQueryParser.parse(req);
        mongooseQuery = { $and: [mongooseQuery, req?.params] };
        return await agencySchemas.getAgencySchemas(mongooseQuery);
    }

    public async getAgencySchema(req: any) {
        let mongooseQuery = await mongooseQueryParser.parse(req);
        mongooseQuery = { $and: [mongooseQuery, req?.params] };
        return await agencySchemas.getAgencySchema(mongooseQuery);
    }

    public async deleteAgencySchema(req: any) {
        return await agencySchemas.deleteAgencySchema(req?.params?._id);
    }

    public async validateAgencySchema(data: any, schemaName: string) {
        const query = { agencyId: String(data?.agencyId) };
        const model: any = await agencySchemas.getAgencySchemas(query);
        if (!model.length) return Promise.resolve(null);

        const keys = Object.keys(data);
        const schemas = model[0][schemaName].map((d: { name: any }) => d.name);

        for (const schema of schemas) {
            if (!keys.includes(schema)) {
                return Promise.resolve(null);
            }
        }

        for (const key of keys) {
            if (!schemas.includes(key)) {
                delete data[key];
            }
        }

        return Promise.resolve(data);
    }
}

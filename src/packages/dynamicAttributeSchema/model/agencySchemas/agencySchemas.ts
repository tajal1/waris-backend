import { agencySchemas } from '../../db/model/AgencySchema';

export class AgencySchemas {
    public async createAgencySchema(req: any) {
        const data = { ...req.body, ...req.params };
        return await agencySchemas.createAgencySchema(data);
    }

    public async updateAgencySchema(req: any) {
        const model = await this.getAgencySchema(req);
        if (model === null) return Promise.resolve(null);
        // return db.Schema.updateSchema(model, req.body);
        return new Promise((resolved, reject) => {
            setTimeout(() => resolved(req?.body), 0);
        });
    }

    public async patchAgencySchema(req: any) {
        const model = await this.getAgencySchema(req);
        if (model === null) return Promise.resolve(null);
        // return db.Schema.updateSchema(model, req.body);
        return new Promise((resolved, reject) => {
            setTimeout(() => resolved(req?.body), 0);
        });
    }

    public async getAgencySchemas(req: any) {
        // const query = await schemaQueryParser.parse(req);
        // return db.Schema.getSchemas(query);
        return new Promise((resolved, reject) => {
            setTimeout(() => resolved([]), 0);
        });
    }

    public async getAgencySchema(req: any) {
        // const query = await schemaQueryParser.parse(req);
        // return db.Schema.getSchema(req?.params?.id, 'include' in query ? query.include : null);
        return new Promise((resolved, reject) => {
            setTimeout(() => resolved(null), 0);
        });
    }

    public deleteAgencySchema(req: any) {
        // return db.Schema.deleteSchema(req.params);
        return new Promise((resolved, reject) => {
            setTimeout(() => resolved(null), 0);
        });
    }
}

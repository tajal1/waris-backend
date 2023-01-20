import mongoose from 'mongoose';
import { agencySchemas } from '../../db/model/AgencySchema';

const mongooseAgencySchemaTransform = require('lib-transform-to-mongoose-query');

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
        let mongooseQuery = await mongooseAgencySchemaTransform.transform(req);
        const params = req?.params;
        const keys = Object.keys(params);

        if (params?._id) {
            params._id = new mongoose.Types.ObjectId(params?._id);
        }

        for (let key of keys) {
            const number = Number(params[key]);

            if (!isNaN(number)) {
                params[key] = number;
            }
        }

        if (Array.isArray(mongooseQuery)) {
            mongooseQuery.unshift({ $match: params });
        } else if (typeof mongooseQuery === 'object') {
            mongooseQuery = {
                $and: [mongooseQuery, params]
            };
        }

        return await agencySchemas.getAgencySchemas(mongooseQuery);
    }

    public async getAgencySchema(req: any) {
        let mongooseQuery = await mongooseAgencySchemaTransform.transform(req);
        const params = req?.params;
        const keys = Object.keys(params);

        if (params?._id) {
            params._id = new mongoose.Types.ObjectId(params?._id);
        }

        for (let key of keys) {
            const number = Number(params[key]);

            if (!isNaN(number)) {
                params[key] = number;
            }
        }

        if (Array.isArray(mongooseQuery)) {
            mongooseQuery.unshift({ $match: params });
        } else if (typeof mongooseQuery === 'object') {
            mongooseQuery = {
                $and: [mongooseQuery, params]
            };
        }

        return await agencySchemas.getAgencySchema(mongooseQuery);
    }

    public async deleteAgencySchema(req: any) {
        return await agencySchemas.deleteAgencySchema(req?.params?._id);
    }
}

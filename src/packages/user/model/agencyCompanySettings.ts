import mongoose from 'mongoose';
import { agencyCompanySetting } from '../db/documents/models/AgencyCompanySetting';

const mongooseAgencyCompanySettingTransform = require('lib-transform-to-mongoose-query');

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
        let mongooseQuery = await mongooseAgencyCompanySettingTransform.transform(req);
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

        return await agencyCompanySetting.getAgencyCompanySettings(mongooseQuery);
    }

    public async getAgencyCompanySetting(req: any) {
        let mongooseQuery = await mongooseAgencyCompanySettingTransform.transform(req);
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

        return await agencyCompanySetting.getAgencyCompanySetting(mongooseQuery);
    }

    public async deleteAgencyCompanySetting(req: any) {
        return agencyCompanySetting.deleteAgencyCompanySetting(req?.params?._id);
    }
}

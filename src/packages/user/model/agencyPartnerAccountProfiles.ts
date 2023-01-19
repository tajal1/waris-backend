import mongoose from 'mongoose';
import { agencyPartnerAccountProfile } from '../db/documents/models/AgencyPartnerAccountProfile';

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
        let mongooseQuery = await mongooseAgencyPartnerAccountProfileTransform.transform(req);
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

        return await agencyPartnerAccountProfile.getAgencyPartnerAccountProfiles(mongooseQuery);
    }

    public async getAgencyPartnerAccountProfile(req: any) {
        let mongooseQuery = await mongooseAgencyPartnerAccountProfileTransform.transform(req);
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

        return await agencyPartnerAccountProfile.getAgencyPartnerAccountProfile(mongooseQuery);
    }

    public async deleteAgencyPartnerAccountProfile(req: any) {
        return await agencyPartnerAccountProfile.deleteAgencyPartnerAccountProfile(req?.params?._id);
    }
}

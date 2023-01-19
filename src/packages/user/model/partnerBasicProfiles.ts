import mongoose from 'mongoose';
import { partnerBasicProfile } from '../db/documents/models/PartnerBasicProfile';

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
        let mongooseQuery = await mongoosePartnerBasicProfileTransform.transform(req);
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

        return await partnerBasicProfile.getPartnerBasicProfiles(mongooseQuery);
    }

    public async getPartnerBasicProfile(req: any) {
        let mongooseQuery = await mongoosePartnerBasicProfileTransform.transform(req);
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

        return await partnerBasicProfile.getPartnerBasicProfile(mongooseQuery);
    }

    public async deletePartnerBasicProfile(req: any) {
        return await partnerBasicProfile.deletePartnerBasicProfile(req?.params?._id);
    }
}

import mongoose from 'mongoose';
import { AgencyPartnerAccountProfile } from '../db/documents/models/AgencyPartnerAccountProfile';
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

const mongooseAgencyPartnerAccountProfileTransform = require('lib-transform-to-mongoose-query');

export default class AgencyPartnerAccountProfiles implements IResComm {
    public async createAgencyPartnerAccountProfile(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyPartnerAccountProfile',
            Method.post,
            req,
            AgencyPartnerAccountProfile
        );
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await AgencyPartnerAccountProfile.createModel(data);
        }
        return res;
    }

    public async updateAgencyPartnerAccountProfile(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyPartnerAccountProfile',
            Method.put,
            req,
            AgencyPartnerAccountProfile
        );
        if (!res) {
            const model = await this.getAgencyPartnerAccountProfile(req);
            if (model === null) return Promise.resolve(null);
            res = await AgencyPartnerAccountProfile.updateModel(req?.params?._id, req?.body);
        }
        return res;
    }

    public async patchAgencyPartnerAccountProfile(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyPartnerAccountProfile',
            Method.patch,
            req,
            AgencyPartnerAccountProfile
        );
        if (!res) {
            const model = await this.getAgencyPartnerAccountProfile(req);
            if (model === null) return Promise.resolve(null);
            res = await AgencyPartnerAccountProfile.updateModel(req?.params?._id, req?.body);
        }
        return res;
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

        let res: any = await Invoker.instance.invoke(
            'AgencyPartnerAccountProfile',
            Method.gets,
            mongooseQuery,
            AgencyPartnerAccountProfile
        );
        if (!res) res = AgencyPartnerAccountProfile.getModelCollection(mongooseQuery);
        return res;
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

        let res: any = await Invoker.instance.invoke(
            'AgencyPartnerAccountProfile',
            Method.get,
            mongooseQuery,
            AgencyPartnerAccountProfile
        );
        if (!res) res = await AgencyPartnerAccountProfile.getModel(mongooseQuery);
        return res;
    }

    public async deleteAgencyPartnerAccountProfile(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgencyPartnerAccountProfile',
            Method.del,
            req,
            AgencyPartnerAccountProfile
        );
        if (!res) res = AgencyPartnerAccountProfile.deleteModel(req?.params?._id);
        return res;
    }

    /***************************************************** IRC *******************************************/
    get(query: any, isCollection: boolean = false) {
        return isCollection
            ? AgencyPartnerAccountProfile.getModelCollection(query)
            : AgencyPartnerAccountProfile.getModelById(query?.params?._id, 'include' in query ? query.include : null);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await AgencyPartnerAccountProfile.getModelById(
            query?.params?._id,
            'include' in query ? query.include : null
        );
        return validationLogic(res);
    }

    transact<T>(method: string, query: any, transaction: T, data?: any): any {
        enum AllowedMethods {
            post = 'POST',
            put = 'PUT',
            patch = 'PATCH',
            delete = 'DELETE'
        }

        switch (method) {
            case AllowedMethods.post:
                return AgencyPartnerAccountProfile.createModel(query);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return AgencyPartnerAccountProfile.updateModel(query._id, data);
            case AllowedMethods.delete:
                return AgencyPartnerAccountProfile.deleteModel(query._id);
        }
    }
}

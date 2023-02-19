import mongoose from 'mongoose';
import {PartnerBasicProfile} from '../db/documents/models/PartnerBasicProfile';
import {IResComm} from 'lib-irc';
import {Invoker, Method} from 'lib-logic-injection-interface';

const mongoosePartnerBasicProfileTransform = require('lib-transform-to-mongoose-query');

export default class PartnerBasicProfiles implements IResComm {
    public async createPartnerBasicProfile(req: any) {
        let res: any = await Invoker.instance.invoke('PartnerBasicProfile', Method.post, req, PartnerBasicProfile);
        if (!res) {
            const data = {...req.body, ...req.params};
            res = await PartnerBasicProfile.createModel(data);
        }
        return res;
    }

    public async updatePartnerBasicProfile(req: any) {
        let res: any = await Invoker.instance.invoke('PartnerBasicProfile', Method.put, req, PartnerBasicProfile);
        if (!res) {
            const model = await this.getPartnerBasicProfile(req);
            if (model === null) return Promise.resolve(null);
            res = await PartnerBasicProfile.updateModel(req?.params?._id, req?.body);
        }
        return res;
    }

    public async patchPartnerBasicProfile(req: any) {
        let res: any = await Invoker.instance.invoke('PartnerBasicProfile', Method.patch, req, PartnerBasicProfile);
        if (!res) {
            const model = await this.getPartnerBasicProfile(req);
            if (model === null) return Promise.resolve(null);
            res = await PartnerBasicProfile.updateModel(req?.params?._id, req?.body);
        }
        return res;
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
            mongooseQuery.unshift({$match: params});
        } else if (typeof mongooseQuery === 'object') {
            mongooseQuery = {
                $and: [mongooseQuery, params]
            };
        }

        let res: any = await Invoker.instance.invoke('PartnerBasicProfile', Method.gets, mongooseQuery, PartnerBasicProfile);
        if (!res) res = PartnerBasicProfile.getModelCollection(mongooseQuery);
        return res;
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
            mongooseQuery.unshift({$match: params});
        } else if (typeof mongooseQuery === 'object') {
            mongooseQuery = {
                $and: [mongooseQuery, params]
            };
        }

        let res: any = await Invoker.instance.invoke('PartnerBasicProfile', Method.get, mongooseQuery, PartnerBasicProfile);
        if (!res) {
            console.log("PartnerBasicProfile res--", mongooseQuery);
            res = await PartnerBasicProfile.getModelById(mongooseQuery, 'include' in mongooseQuery ? mongooseQuery.include : null);
            console.log("PartnerBasicProfile res2--", res);

        }
        return res;
    }

    public async deletePartnerBasicProfile(req: any) {
        let res: any = await Invoker.instance.invoke('PartnerBasicProfile', Method.del, req, PartnerBasicProfile);
        if (!res) res = PartnerBasicProfile.deleteModel(req?.params?._id);
        return res;
    }


    /***************************************************** IRC *******************************************/
    get(query: any, isCollection: boolean = false) {
        return isCollection
            ? PartnerBasicProfile.getModelCollection(query)
            : PartnerBasicProfile.getModelById(query?.params?._id, 'include' in query ? query.include : null);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await PartnerBasicProfile.getModelById(query?.params?._id, 'include' in query ? query.include : null);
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
                return PartnerBasicProfile.createModel(query);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return PartnerBasicProfile.updateModel(query._id, data);
            case AllowedMethods.delete:
                return PartnerBasicProfile.deleteModel(query._id);
        }
    }
}

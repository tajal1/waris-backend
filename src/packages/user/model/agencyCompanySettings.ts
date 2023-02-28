import mongoose from 'mongoose';
import { AgencyCompanySetting } from '../db/documents/models/AgencyCompanySetting';
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

const mongooseAgencyCompanySettingTransform = require('lib-transform-to-mongoose-query');

export default class AgencyCompanySettings implements IResComm {
    public async createAgencyCompanySetting(req: any) {
        let res: any = await Invoker.instance.invoke('AgencyCompanySetting', Method.post, req, AgencyCompanySetting);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await AgencyCompanySetting.createModel(data);
        }
        return res;
    }

    public async updateAgencyCompanySetting(req: any) {
        let res: any = await Invoker.instance.invoke('AgencyCompanySetting', Method.put, req, AgencyCompanySetting);
        if (!res) {
            const model = await this.getAgencyCompanySetting(req);
            if (model === null) return Promise.resolve(null);
            res = await AgencyCompanySetting.updateModel(req?.params?._id, req?.body);
        }
        return res;
    }

    public async patchAgencyCompanySetting(req: any) {
        let res: any = await Invoker.instance.invoke('AgencyCompanySetting', Method.patch, req, AgencyCompanySetting);
        if (!res) {
            const model = await this.getAgencyCompanySetting(req);
            if (model === null) return Promise.resolve(null);
            res = await AgencyCompanySetting.updateModel(req?.params?._id, req?.body);
        }
        return res;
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

        let res: any = await Invoker.instance.invoke(
            'AgencyCompanySetting',
            Method.gets,
            mongooseQuery,
            AgencyCompanySetting
        );
        if (!res) res = AgencyCompanySetting.getModelCollection(mongooseQuery);
        return res;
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

        let res: any = await Invoker.instance.invoke(
            'AgencyCompanySetting',
            Method.get,
            mongooseQuery,
            AgencyCompanySetting
        );
        if (!res) res = await AgencyCompanySetting.getModel(mongooseQuery);
        return res;
    }

    public async deleteAgencyCompanySetting(req: any) {
        let res: any = await Invoker.instance.invoke('AgencyCompanySetting', Method.del, req, AgencyCompanySetting);
        if (!res) res = AgencyCompanySetting.deleteModel(req?.params?._id);
        return res;
    }

    /***************************************************** IRC *******************************************/
    get(query: any, isCollection: boolean = false) {
        return isCollection
            ? AgencyCompanySetting.getModelCollection(query)
            : AgencyCompanySetting.getModelById(query?.params?._id, 'include' in query ? query.include : null);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await AgencyCompanySetting.getModelById(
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
                return AgencyCompanySetting.createModel(query);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return AgencyCompanySetting.updateModel(query._id, data);
            case AllowedMethods.delete:
                return AgencyCompanySetting.deleteModel(query._id);
        }
    }
}

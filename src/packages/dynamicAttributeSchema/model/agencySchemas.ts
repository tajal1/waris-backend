import mongoose from 'mongoose';
import { AgencySchema } from '../db/documents/models/AgencySchema';
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

const mongooseAgencySchemaTransform = require('lib-transform-to-mongoose-query');

export default class AgencySchemas implements IResComm {
    public async createAgencySchema(req: any) {
        let res: any = await Invoker.instance.invoke('AgencySchema', Method.post, req, AgencySchema);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await AgencySchema.createModel(data);
        }
        return res;
    }

    public async updateAgencySchema(req: any) {
        let res: any = await Invoker.instance.invoke('AgencySchema', Method.put, req, AgencySchema);
        if (!res) {
            const model = await this.getAgencySchema(req);
            if (model === null) return Promise.resolve(null);
            res = await AgencySchema.updateModel(req?.params?._id, req?.body);
        }
        return res;
    }

    public async patchAgencySchema(req: any) {
        let res: any = await Invoker.instance.invoke('AgencySchema', Method.patch, req, AgencySchema);
        if (!res) {
            const model = await this.getAgencySchema(req);
            if (model === null) return Promise.resolve(null);
            res = await AgencySchema.updateModel(req?.params?._id, req?.body);
        }
        return res;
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

        let res: any = await Invoker.instance.invoke('AgencySchema', Method.gets, mongooseQuery, AgencySchema);
        if (!res) res = AgencySchema.getModelCollection(mongooseQuery);
        return res;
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

        let res: any = await Invoker.instance.invoke('AgencySchema', Method.get, mongooseQuery, AgencySchema);
        if (!res) res = await AgencySchema.getModel(mongooseQuery);
        return res;
    }

    public async deleteAgencySchema(req: any) {
        let res: any = await Invoker.instance.invoke('AgencySchema', Method.del, req, AgencySchema);
        if (!res) res = AgencySchema.deleteModel(req?.params?._id);
        return res;
    }

    /***************************************************** IRC *******************************************/
    get(query: any, isCollection: boolean = false) {
        return isCollection
            ? AgencySchema.getModelCollection(query)
            : AgencySchema.getModelById(query?.params?._id, 'include' in query ? query.include : null);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await AgencySchema.getModelById(query?.params?._id, 'include' in query ? query.include : null);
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
                return AgencySchema.createModel(query);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return AgencySchema.updateModel(query._id, data);
            case AllowedMethods.delete:
                return AgencySchema.deleteModel(query._id);
        }
    }
}

const db = require('../db/models');
const jobQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class PartnerContractIntentions implements IResComm {
    async createPartnerContractIntention(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PartnerContractIntention',
            Method.post,
            req,
            db.PartnerContractIntention
        );
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.PartnerContractIntention.createModel(data);
        }
        return res;
    }

    async updatePartnerContractIntention(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PartnerContractIntention',
            Method.put,
            req,
            db.PartnerContractIntention
        );
        if (!res) {
            const model = await this.getPartnerContractIntention(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PartnerContractIntention.updateModel(model, req.body);
        }
        return res;
    }

    async patchPartnerContractIntention(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PartnerContractIntention',
            Method.patch,
            req,
            db.PartnerContractIntention
        );
        if (!res) {
            const model = await this.getPartnerContractIntention(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PartnerContractIntention.updateModel(model, req.body);
        }
        return res;
    }

    async getPartnerContractIntentions(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'PartnerContractIntention',
            Method.gets,
            query,
            db.PartnerContractIntention
        );
        if (!res) res = await db.PartnerContractIntention.getModelCollection(query);
        return res;
    }

    async getPartnerContractIntention(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'PartnerContractIntention',
            Method.get,
            query,
            db.PartnerContractIntention
        );
        if (!res)
            res = await db.PartnerContractIntention.getModelById(
                req?.params?.id,
                'include' in query ? query.include : null
            );
        return res;
    }

    async deletePartnerContractIntention(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PartnerContractIntention',
            Method.del,
            req,
            db.PartnerContractIntention
        );
        if (!res) res = await db.PartnerContractIntention.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await jobQueryParser.parse(query);
        return isCollection
            ? db.PartnerContractIntention.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.PartnerContractIntention.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.PartnerContractIntention.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.PartnerContractIntention.getModelById(
            query?.params?.id,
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
                return db.PartnerContractIntention.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.PartnerContractIntention.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.PartnerContractIntention.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

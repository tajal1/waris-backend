const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class PartnerAccountAgencyAgentAccountAgencyMemos implements IResComm {
    async createPartnerAccountAgencyAgentAccountAgencyMemo(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountAgencyAgentAccountAgencyMemo',
            Method.post,
            req,
            db.PartnerAccountAgencyAgentAccountAgencyMemo
        );
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.PartnerAccountAgencyAgentAccountAgencyMemo.createModel(data);
        }
        return res;
    }

    async updatePartnerAccountAgencyAgentAccountAgencyMemo(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountAgencyAgentAccountAgencyMemo',
            Method.put,
            req,
            db.PartnerAccountAgencyAgentAccountAgencyMemo
        );
        if (!res) {
            const model = await this.getPartnerAccountAgencyAgentAccountAgencyMemo(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PartnerAccountAgencyAgentAccountAgencyMemo.updateModel(model, req.body);
        }
        return res;
    }

    async patchPartnerAccountAgencyAgentAccountAgencyMemo(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountAgencyAgentAccountAgencyMemo',
            Method.patch,
            req,
            db.PartnerAccountAgencyAgentAccountAgencyMemo
        );
        if (!res) {
            const model = await this.getPartnerAccountAgencyAgentAccountAgencyMemo(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PartnerAccountAgencyAgentAccountAgencyMemo.updateModel(model, req.body);
        }
        return res;
    }

    async getPartnerAccountAgencyAgentAccountAgencyMemos(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountAgencyAgentAccountAgencyMemo',
            Method.gets,
            query,
            db.PartnerAccountAgencyAgentAccountAgencyMemo
        );
        if (!res) res = await db.PartnerAccountAgencyAgentAccountAgencyMemo.getModelCollection(query);
        return res;
    }

    async getPartnerAccountAgencyAgentAccountAgencyMemo(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountAgencyAgentAccountAgencyMemo',
            Method.get,
            query,
            db.PartnerAccountAgencyAgentAccountAgencyMemo
        );
        if (!res) res = await db.PartnerAccountAgencyAgentAccountAgencyMemo.getModel(query);
        return res;
    }

    async deletePartnerAccountAgencyAgentAccountAgencyMemo(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountAgencyAgentAccountAgencyMemo',
            Method.del,
            req,
            db.PartnerAccountAgencyAgentAccountAgencyMemo
        );
        if (!res) res = await db.PartnerAccountAgencyAgentAccountAgencyMemo.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.PartnerAccountAgencyAgentAccountAgencyMemo.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.PartnerAccountAgencyAgentAccountAgencyMemo.getModelById(
                  query?.params?.id,
                  'include' in query ? query.include : null
              )
            : db.PartnerAccountAgencyAgentAccountAgencyMemo.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.PartnerAccountAgencyAgentAccountAgencyMemo.getModelById(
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
                return db.PartnerAccountAgencyAgentAccountAgencyMemo.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.PartnerAccountAgencyAgentAccountAgencyMemo.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.PartnerAccountAgencyAgentAccountAgencyMemo.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

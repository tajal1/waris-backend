const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class AgentAccountAgencyPartnerAccountAgencyFavorites implements IResComm {
    async createAgentAccountAgencyPartnerAccountAgencyFavorite(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgentAccountAgencyPartnerAccountAgencyFavorite',
            Method.post,
            req,
            db.AgentAccountAgencyPartnerAccountAgencyFavorite
        );
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.AgentAccountAgencyPartnerAccountAgencyFavorite.createModel(data);
        }
        return res;
    }

    async updateAgentAccountAgencyPartnerAccountAgencyFavorite(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgentAccountAgencyPartnerAccountAgencyFavorite',
            Method.put,
            req,
            db.AgentAccountAgencyPartnerAccountAgencyFavorite
        );
        if (!res) {
            const model = await this.getAgentAccountAgencyPartnerAccountAgencyFavorite(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgentAccountAgencyPartnerAccountAgencyFavorite.updateModel(model, req.body);
        }
        return res;
    }

    async patchAgentAccountAgencyPartnerAccountAgencyFavorite(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgentAccountAgencyPartnerAccountAgencyFavorite',
            Method.patch,
            req,
            db.AgentAccountAgencyPartnerAccountAgencyFavorite
        );
        if (!res) {
            const model = await this.getAgentAccountAgencyPartnerAccountAgencyFavorite(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgentAccountAgencyPartnerAccountAgencyFavorite.updateModel(model, req.body);
        }
        return res;
    }

    async getAgentAccountAgencyPartnerAccountAgencyFavorites(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'AgentAccountAgencyPartnerAccountAgencyFavorite',
            Method.gets,
            query,
            db.AgentAccountAgencyPartnerAccountAgencyFavorite
        );
        if (!res) res = await db.AgentAccountAgencyPartnerAccountAgencyFavorite.getModelCollection(query);
        return res;
    }

    async getAgentAccountAgencyPartnerAccountAgencyFavorite(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'AgentAccountAgencyPartnerAccountAgencyFavorite',
            Method.get,
            query,
            db.AgentAccountAgencyPartnerAccountAgencyFavorite
        );
        if (!res) res = await db.AgentAccountAgencyPartnerAccountAgencyFavorite.getModel(query);
        return res;
    }

    async deleteAgentAccountAgencyPartnerAccountAgencyFavorite(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgentAccountAgencyPartnerAccountAgencyFavorite',
            Method.del,
            req,
            db.AgentAccountAgencyPartnerAccountAgencyFavorite
        );
        if (!res) res = await db.AgentAccountAgencyPartnerAccountAgencyFavorite.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.AgentAccountAgencyPartnerAccountAgencyFavorite.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.AgentAccountAgencyPartnerAccountAgencyFavorite.getModelById(
                  query?.params?.id,
                  'include' in query ? query.include : null
              )
            : db.AgentAccountAgencyPartnerAccountAgencyFavorite.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.AgentAccountAgencyPartnerAccountAgencyFavorite.getModelById(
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
                return db.AgentAccountAgencyPartnerAccountAgencyFavorite.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.AgentAccountAgencyPartnerAccountAgencyFavorite.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.AgentAccountAgencyPartnerAccountAgencyFavorite.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

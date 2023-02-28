const db = require('../db/models');
const jobQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class Contracts implements IResComm {
    async createContract(req: any) {
        let res: any = await Invoker.instance.invoke('Contract', Method.post, req, db.Contract);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.Contract.createModel(data);
        }
        return res;
    }

    async updateContract(req: any) {
        let res: any = await Invoker.instance.invoke('Contract', Method.put, req, db.Contract);
        if (!res) {
            const model = await this.getContract(req);
            if (model === null) return Promise.resolve(null);
            res = await db.Contract.updateModel(model, req.body);
        }
        return res;
    }

    async patchContract(req: any) {
        let res: any = await Invoker.instance.invoke('Contract', Method.patch, req, db.Contract);
        if (!res) {
            const model = await this.getContract(req);
            if (model === null) return Promise.resolve(null);
            res = await db.Contract.updateModel(model, req.body);
        }
        return res;
    }

    async getContracts(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('Contract', Method.gets, query, db.Contract);
        if (!res) res = await db.Contract.getModelCollection(query);
        return res;
    }

    async getContract(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('Contract', Method.get, query, db.Contract);
        if (!res) res = await db.Contract.getModel(query);
        return res;
    }

    async deleteContract(req: any) {
        let res: any = await Invoker.instance.invoke('Contract', Method.del, req, db.Contract);
        if (!res) res = await db.Contract.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await jobQueryParser.parse(query);
        return isCollection
            ? db.Contract.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.Contract.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.Contract.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.Contract.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.Contract.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.Contract.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.Contract.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

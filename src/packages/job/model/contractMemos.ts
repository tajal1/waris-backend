const db = require('../db/models');
const jobQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class ContractMemos implements IResComm {
    async createContractMemo(req: any) {
        let res: any = await Invoker.instance.invoke('ContractMemo', Method.post, req, db.ContractMemo);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.ContractMemo.createModel(data);
        }
        return res;
    }

    async updateContractMemo(req: any) {
        let res: any = await Invoker.instance.invoke('ContractMemo', Method.put, req, db.ContractMemo);
        if (!res) {
            const model = await this.getContractMemo(req);
            if (model === null) return Promise.resolve(null);
            res = await db.ContractMemo.updateModel(model, req.body);
        }
        return res;
    }

    async patchContractMemo(req: any) {
        let res: any = await Invoker.instance.invoke('ContractMemo', Method.patch, req, db.ContractMemo);
        if (!res) {
            const model = await this.getContractMemo(req);
            if (model === null) return Promise.resolve(null);
            res = await db.ContractMemo.updateModel(model, req.body);
        }
        return res;
    }

    async getContractMemos(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('ContractMemo', Method.gets, query, db.ContractMemo);
        if (!res) res = await db.ContractMemo.getModelCollection(query);
        return res;
    }

    async getContractMemo(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('ContractMemo', Method.get, query, db.ContractMemo);
        if (!res) res = await db.ContractMemo.getModel(query);
        return res;
    }

    async deleteContractMemo(req: any) {
        let res: any = await Invoker.instance.invoke('ContractMemo', Method.del, req, db.ContractMemo);
        if (!res) res = await db.ContractMemo.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await jobQueryParser.parse(query);
        return isCollection
            ? db.ContractMemo.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.ContractMemo.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.ContractMemo.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.ContractMemo.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.ContractMemo.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.ContractMemo.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.ContractMemo.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

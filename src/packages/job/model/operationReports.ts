const db = require('../db/models');
const jobQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class OperationReports implements IResComm {
    async createOperationReport(req: any) {
        let res: any = await Invoker.instance.invoke('OperationReport', Method.post, req, db.OperationReport);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.OperationReport.createModel(data);
        }
        return res;
    }

    async updateOperationReport(req: any) {
        let res: any = await Invoker.instance.invoke('OperationReport', Method.put, req, db.OperationReport);
        if (!res) {
            const model = await this.getOperationReport(req);
            if (model === null) return Promise.resolve(null);
            res = await db.OperationReport.updateModel(model, req.body);
        }
        return res;
    }

    async patchOperationReport(req: any) {
        let res: any = await Invoker.instance.invoke('OperationReport', Method.patch, req, db.OperationReport);
        if (!res) {
            const model = await this.getOperationReport(req);
            if (model === null) return Promise.resolve(null);
            res = await db.OperationReport.updateModel(model, req.body);
        }
        return res;
    }

    async getOperationReports(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('OperationReport', Method.gets, query, db.OperationReport);
        if (!res) res = await db.OperationReport.getModelCollection(query);
        return res;
    }

    async getOperationReport(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('OperationReport', Method.get, query, db.OperationReport);
        if (!res)
            res = await db.OperationReport.getModelById(req?.params?.id, 'include' in query ? query.include : null);
        return res;
    }

    async deleteOperationReport(req: any) {
        let res: any = await Invoker.instance.invoke('OperationReport', Method.del, req, db.OperationReport);
        if (!res) res = await db.OperationReport.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await jobQueryParser.parse(query);
        return isCollection
            ? db.OperationReport.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.OperationReport.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.OperationReport.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.OperationReport.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.OperationReport.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.OperationReport.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.OperationReport.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

const db = require('../db/models');
const billingQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class PartnerInvoiceOperationBills implements IResComm {
    async createPartnerInvoiceOperationBill(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PartnerInvoiceOperationBill',
            Method.post,
            req,
            db.PartnerInvoiceOperationBill
        );
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.PartnerInvoiceOperationBill.createModel(data);
        }
        return res;
    }

    async updatePartnerInvoiceOperationBill(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PartnerInvoiceOperationBill',
            Method.put,
            req,
            db.PartnerInvoiceOperationBill
        );
        if (!res) {
            const model = await this.getPartnerInvoiceOperationBill(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PartnerInvoiceOperationBill.updateModel(model, req.body);
        }
        return res;
    }

    async patchPartnerInvoiceOperationBill(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PartnerInvoiceOperationBill',
            Method.patch,
            req,
            db.PartnerInvoiceOperationBill
        );
        if (!res) {
            const model = await this.getPartnerInvoiceOperationBill(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PartnerInvoiceOperationBill.updateModel(model, req.body);
        }
        return res;
    }

    async getPartnerInvoiceOperationBills(req: any) {
        const query = await billingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'PartnerInvoiceOperationBill',
            Method.gets,
            query,
            db.PartnerInvoiceOperationBill
        );
        if (!res) res = await db.PartnerInvoiceOperationBill.getModelCollection(query);
        return res;
    }

    async getPartnerInvoiceOperationBill(req: any) {
        const query = await billingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'PartnerInvoiceOperationBill',
            Method.get,
            query,
            db.PartnerInvoiceOperationBill
        );
        if (!res) res = await db.PartnerInvoiceOperationBill.getModel(query);
        return res;
    }

    async deletePartnerInvoiceOperationBill(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PartnerInvoiceOperationBill',
            Method.del,
            req,
            db.PartnerInvoiceOperationBill
        );
        if (!res) res = await db.PartnerInvoiceOperationBill.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await billingQueryParser.parse(query);
        return isCollection
            ? db.PartnerInvoiceOperationBill.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.PartnerInvoiceOperationBill.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.PartnerInvoiceOperationBill.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.PartnerInvoiceOperationBill.getModelById(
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
                return db.PartnerInvoiceOperationBill.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.PartnerInvoiceOperationBill.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.PartnerInvoiceOperationBill.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}

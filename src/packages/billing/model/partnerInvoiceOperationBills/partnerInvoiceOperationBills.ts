const db = require('../../db/models');
const billingQueryParser = require('../../queryParser/queryParser');
export class PartnerInvoiceOperationBills {
    public createPartnerInvoiceOperationBill(req: any) {
        const data = { ...req.body, ...req.params };
        return db.PartnerInvoiceOperationBill.createPartnerInvoiceOperationBill(data);
    }
    public async updatePartnerInvoiceOperationBill(req: any) {
        const model = await this.getPartnerInvoiceOperationBill(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerInvoiceOperationBill.updatePartnerInvoiceOperationBill(model, req.body);
    }
    public async patchPartnerInvoiceOperationBill(req: any) {
        const model = await this.getPartnerInvoiceOperationBill(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerInvoiceOperationBill.updatePartnerInvoiceOperationBill(model, req.body);
    }
    public async getPartnerInvoiceOperationBills(req: any) {
        const query = await billingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.PartnerInvoiceOperationBill.getPartnerInvoiceOperationBills(query);
    }

    public async getPartnerInvoiceOperationBill(req: any) {
        const query = await billingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.PartnerInvoiceOperationBill.getPartnerInvoiceOperationBill(query);
    }

    public deletePartnerInvoiceOperationBill(req: any) {
        return db.PartnerInvoiceOperationBill.deletePartnerInvoiceOperationBill(req.params);
    }
}

const db = require('../../db/models');
const billingQueryParser = require('../../queryParser/queryParser');
export class PartnerInvoices {
    public createPartnerInvoice(req: any) {
        const data = { ...req.body, ...req.params };
        return db.PartnerInvoice.createPartnerInvoice(data);
    }
    public async updatePartnerInvoice(req: any) {
        const model = await this.getPartnerInvoice(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerInvoice.updatePartnerInvoice(model, req.body);
    }
    public async patchPartnerInvoice(req: any) {
        const model = await this.getPartnerInvoice(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerInvoice.updatePartnerInvoice(model, req.body);
    }
    public async getPartnerInvoices(req: any) {
        const query = await billingQueryParser.parse(req);
        return db.PartnerInvoice.getPartnerInvoices(query);
    }

    public async getPartnerInvoice(req: any) {
        const query = await billingQueryParser.parse(req);
        return db.PartnerInvoice.getPartnerInvoiceById(req?.params?.id, 'include' in query ? query.include : null);
    }

    public deletePartnerInvoice(req: any) {
        return db.PartnerInvoice.deletePartnerInvoice(req.params);
    }
}

const db = require('../../db/models');
const billingQueryParser = require('../../queryParser/queryParser');
export class Quotations {
    public createQuotation(req: any) {
        const data = { ...req.body, ...req.params };
        return db.Quotation.createQuotation(data);
    }
    public async updateQuotation(req: any) {
        const model = await this.getQuotation(req);
        if (model === null) return Promise.resolve(null);
        return db.Quotation.updateQuotation(model, req.body);
    }
    public async patchQuotation(req: any) {
        const model = await this.getQuotation(req);
        if (model === null) return Promise.resolve(null);
        return db.Quotation.updateQuotation(model, req.body);
    }
    public async getQuotations(req: any) {
        const query = await billingQueryParser.parse(req);
        return db.Quotation.getQuotations(query);
    }

    public async getQuotation(req: any) {
        const query = await billingQueryParser.parse(req);
        return db.Quotation.getQuotationById(req?.params?.id, 'include' in query ? query.include : null);
    }

    public deleteQuotation(req: any) {
        return db.Quotation.deleteQuotation(req.params);
    }
}

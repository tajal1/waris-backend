const db = require('../../db/models');
const billingQueryParser = require('../../queryParser/queryParser');
export class QuotationItems {
    public createQuotationItem(req: any) {
        const data = { ...req.body, ...req.params };
        return db.QuotationItem.createQuotationItem(data);
    }
    public async updateQuotationItem(req: any) {
        const model = await this.getQuotationItem(req);
        if (model === null) return Promise.resolve(null);
        return db.QuotationItem.updateQuotationItem(model, req.body);
    }
    public async patchQuotationItem(req: any) {
        const model = await this.getQuotationItem(req);
        if (model === null) return Promise.resolve(null);
        return db.QuotationItem.updateQuotationItem(model, req.body);
    }
    public async getQuotationItems(req: any) {
        const query = await billingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.QuotationItem.getQuotationItems(query);
    }

    public async getQuotationItem(req: any) {
        const query = await billingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.QuotationItem.getQuotationItem(query);
    }

    public deleteQuotationItem(req: any) {
        return db.QuotationItem.deleteQuotationItem(req.params);
    }
}

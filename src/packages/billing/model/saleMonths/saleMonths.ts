const db = require('../../db/models');
const billingQueryParser = require('../../queryParser/queryParser');
export class SaleMonths {
    public createSaleMonth(req: any) {
        const data = { ...req.body, ...req.params };
        return db.SaleMonth.createSaleMonth(data);
    }
    public async updateSaleMonth(req: any) {
        const model = await this.getSaleMonth(req);
        if (model === null) return Promise.resolve(null);
        return db.SaleMonth.updateSaleMonth(model, req.body);
    }
    public async patchSaleMonth(req: any) {
        const model = await this.getSaleMonth(req);
        if (model === null) return Promise.resolve(null);
        return db.SaleMonth.updateSaleMonth(model, req.body);
    }
    public async getSaleMonths(req: any) {
        const query = await billingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.SaleMonth.getSaleMonths(query);
    }

    public async getSaleMonth(req: any) {
        const query = await billingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.SaleMonth.getSaleMonth(query);
    }

    public deleteSaleMonth(req: any) {
        return db.SaleMonth.deleteSaleMonth(req.params);
    }
}

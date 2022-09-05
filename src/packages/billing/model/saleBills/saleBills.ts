const db = require('../../db/models');
const billingQueryParser = require('../../queryParser/queryParser');
export class SaleBills {
    public createSaleBill(req: any) {
        const data = { ...req.body, ...req.params };
        return db.SaleBill.createSaleBill(data);
    }
    public async updateSaleBill(req: any) {
        const model = await this.getSaleBill(req);
        if (model === null) return Promise.resolve(null);
        return db.SaleBill.updateSaleBill(model, req.body);
    }
    public async patchSaleBill(req: any) {
        const model = await this.getSaleBill(req);
        if (model === null) return Promise.resolve(null);
        return db.SaleBill.updateSaleBill(model, req.body);
    }
    public async getSaleBills(req: any) {
        const query = await billingQueryParser.parse(req);
        return db.SaleBill.getSaleBills(query);
    }

    public async getSaleBill(req: any) {
        const query = await billingQueryParser.parse(req);
        return db.SaleBill.getSaleBillById(req?.params?.id, 'include' in query ? query.include : null);
    }

    public deleteSaleBill(req: any) {
        return db.SaleBill.deleteSaleBill(req.params);
    }
}

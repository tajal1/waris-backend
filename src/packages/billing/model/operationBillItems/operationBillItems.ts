const db = require('../../db/models');
const billingQueryParser = require('../../queryParser/queryParser');
export class OperationBillItems {
    public createOperationBillItem(req: any) {
        const data = { ...req.body, ...req.params };
        return db.OperationBillItem.createOperationBillItem(data);
    }
    public async updateOperationBillItem(req: any) {
        const model = await this.getOperationBillItem(req);
        if (model === null) return Promise.resolve(null);
        return db.OperationBillItem.updateOperationBillItem(model, req.body);
    }
    public async patchOperationBillItem(req: any) {
        const model = await this.getOperationBillItem(req);
        if (model === null) return Promise.resolve(null);
        return db.OperationBillItem.updateOperationBillItem(model, req.body);
    }
    public async getOperationBillItems(req: any) {
        const query = await billingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.OperationBillItem.getOperationBillItems(query);
    }

    public async getOperationBillItem(req: any) {
        const query = await billingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.OperationBillItem.getOperationBillItem(query);
    }

    public deleteOperationBillItem(req: any) {
        return db.OperationBillItem.deleteOperationBillItem(req.params);
    }
}

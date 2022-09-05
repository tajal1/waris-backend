const db = require('../../db/models');
const billingQueryParser = require('../../queryParser/queryParser');
export class OperationBills {
    public createOperationBill(req: any) {
        const data = { ...req.body, ...req.params };
        return db.OperationBill.createOperationBill(data);
    }
    public async updateOperationBill(req: any) {
        const model = await this.getOperationBill(req);
        if (model === null) return Promise.resolve(null);
        return db.OperationBill.updateOperationBill(model, req.body);
    }
    public async patchOperationBill(req: any) {
        const model = await this.getOperationBill(req);
        if (model === null) return Promise.resolve(null);
        return db.OperationBill.updateOperationBill(model, req.body);
    }
    public async getOperationBills(req: any) {
        const query = await billingQueryParser.parse(req);
        return db.OperationBill.getOperationBills(query);
    }

    public async getOperationBill(req: any) {
        const query = await billingQueryParser.parse(req);
        return db.OperationBill.getOperationBillById(req?.params?.id, 'include' in query ? query.include : null);
    }

    public deleteOperationBill(req: any) {
        return db.OperationBill.deleteOperationBill(req.params);
    }
}

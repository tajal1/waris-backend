const db = require('../../db/models');
const billingQueryParser = require('../../queryParser/queryParser');
export class PurchaseOrders {
    public createPurchaseOrder(req: any) {
        const data = { ...req.body, ...req.params };
        return db.PurchaseOrder.createPurchaseOrder(data);
    }
    public async updatePurchaseOrder(req: any) {
        const model = await this.getPurchaseOrder(req);
        if (model === null) return Promise.resolve(null);
        return db.PurchaseOrder.updatePurchaseOrder(model, req.body);
    }
    public async patchPurchaseOrder(req: any) {
        const model = await this.getPurchaseOrder(req);
        if (model === null) return Promise.resolve(null);
        return db.PurchaseOrder.updatePurchaseOrder(model, req.body);
    }
    public async getPurchaseOrders(req: any) {
        const query = await billingQueryParser.parse(req);
        return db.PurchaseOrder.getPurchaseOrders(query);
    }

    public async getPurchaseOrder(req: any) {
        const query = await billingQueryParser.parse(req);
        return db.PurchaseOrder.getPurchaseOrderById(req?.params?.id, 'include' in query ? query.include : null);
    }

    public deletePurchaseOrder(req: any) {
        return db.PurchaseOrder.deletePurchaseOrder(req.params);
    }
}

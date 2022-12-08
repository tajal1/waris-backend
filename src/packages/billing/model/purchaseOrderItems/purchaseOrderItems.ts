const db = require('../../db/models');
const queryParser = require('../../queryParser/queryParser');
export class PurchaseOrderItems {
    public createPurchaseOrderItem(req: any) {
        const data = { ...req.body, ...req.params };
        return db.PurchaseOrderItem.createPurchaseOrderItem(data);
    }
    public async updatePurchaseOrderItem(req: any) {
        const model = await this.getPurchaseOrderItem(req);
        if (model === null) return Promise.resolve(null);
        return db.PurchaseOrderItem.updatePurchaseOrderItem(model, req.body);
    }
    public async patchPurchaseOrderItem(req: any) {
        const model = await this.getPurchaseOrderItem(req);
        if (model === null) return Promise.resolve(null);
        return db.PurchaseOrderItem.updatePurchaseOrderItem(model, req.body);
    }
    public async getPurchaseOrderItems(req: any) {
        const query = await queryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.PurchaseOrderItem.getPurchaseOrderItems(query);
    }

    public async getPurchaseOrderItem(req: any) {
        const query = await queryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.PurchaseOrderItem.getPurchaseOrderItemById(
            req?.params?.id,
            'include' in query ? query.include : null
        );
    }

    public deletePurchaseOrderItem(req: any) {
        return db.PurchaseOrderItem.deletePurchaseOrderItem(req.params);
    }
}

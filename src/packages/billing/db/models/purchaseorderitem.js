'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class PurchaseOrderItem extends Model {
        static associate(models) {
            PurchaseOrderItem.belongsTo(models.PurchaseOrder, {
                as: 'purchaseOrder'
            });
        }
    }
    PurchaseOrderItem.init(
        {
            purchaseOrderId: DataTypes.INTEGER,
            name: DataTypes.STRING,
            unitPrice: DataTypes.INTEGER,
            quantity: DataTypes.INTEGER,
            unit: DataTypes.STRING,
            price: DataTypes.INTEGER,
            isTaxed: DataTypes.INTEGER,
            taxRate: DataTypes.INTEGER,
            tax: DataTypes.INTEGER,
            remarks: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'PurchaseOrderItem'
        }
    );
    PurchaseOrderItem.getPurchaseOrderItemById = (id, include = null) => {
        return PurchaseOrderItem.findByPk(id, { include });
    };
    PurchaseOrderItem.getPurchaseOrderItem = (query) => {
        return PurchaseOrderItem.findOne(query);
    };
    PurchaseOrderItem.getPurchaseOrderItems = (query) => {
        return PurchaseOrderItem.findAndCountAll(query);
    };
    PurchaseOrderItem.createPurchaseOrderItem = (data) => {
        const model = {};
        if (data.purchaseOrderId) model.purchaseOrderId = +data.purchaseOrderId;
        if (data.name) model.name = data.name;
        if (data.unitPrice) model.unitPrice = +data.unitPrice;
        if (data.quantity) model.quantity = +data.quantity;
        if (data.unit) model.unit = data.unit;
        if (data.price) model.price = +data.price;
        if (data.isTaxed) model.isTaxed = +data.isTaxed;
        if (data.taxRate) model.taxRate = +data.taxRate;
        if (data.tax) model.tax = +data.tax;
        if (data.remarks) model.remarks = data.remarks;

        return PurchaseOrderItem.create(model);
    };
    PurchaseOrderItem.updatePurchaseOrderItem = (model, data) => {
        if (data.purchaseOrderId) model.purchaseOrderId = +data.purchaseOrderId;
        if (data.name) model.name = data.name;
        if (data.unitPrice) model.unitPrice = +data.unitPrice;
        if (data.quantity) model.quantity = +data.quantity;
        if (data.unit) model.unit = data.unit;
        if (data.price) model.price = +data.price;
        if (data.isTaxed) model.isTaxed = +data.isTaxed;
        if (data.taxRate) model.taxRate = +data.taxRate;
        if (data.tax) model.tax = +data.tax;
        if (data.remarks) model.remarks = data.remarks;

        return model.save();
    };
    PurchaseOrderItem.deletePurchaseOrderItem = (where) => {
        return PurchaseOrderItem.destroy({ where });
    };
    return PurchaseOrderItem;
};

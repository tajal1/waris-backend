'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class PurchaseOrder extends Model {
        static associate(models) {
            PurchaseOrder.belongsTo(models.Quotation, {
                as: 'quotation'
            });
            PurchaseOrder.hasMany(models.PurchaseOrderItem, {
                as: 'purchaseOrderItems',
                sourceKey: 'id',
                foreignKey: 'purchaseOrderId'
            });
        }
    }
    PurchaseOrder.init(
        {
            jobProgressId: DataTypes.INTEGER,
            quotationId: DataTypes.INTEGER,
            purchaseOrderUID: DataTypes.STRING,
            price: DataTypes.STRING,
            issueDate: DataTypes.DATE,
            reviewStatus: DataTypes.STRING,
            isIssued: DataTypes.BOOLEAN
        },
        {
            sequelize,
            modelName: 'PurchaseOrder'
        }
    );
    PurchaseOrder.getPurchaseOrderById = (id, include = null) => {
        return PurchaseOrder.findByPk(id, { include });
    };
    PurchaseOrder.getPurchaseOrder = (query) => {
        return PurchaseOrder.findOne(query);
    };
    PurchaseOrder.getPurchaseOrders = (query) => {
        return PurchaseOrder.findAndCountAll(query);
    };
    PurchaseOrder.createPurchaseOrder = (data) => {
        const model = {};
        if (data.jobProgressId) model.jobProgressId = +data.jobProgressId;
        if (data.quotationId) model.quotationId = +data.quotationId;
        if (data.purchaseOrderUID) model.purchaseOrderUID = data.purchaseOrderUID;
        if (data.price) model.price = data.price;
        if (data.issueDate) model.issueDate = data.issueDate;
        if (data.reviewStatus) model.reviewStatus = data.reviewStatus;
        if (data.isIssued) model.isIssued = data.isIssued;

        return PurchaseOrder.create(model);
    };
    PurchaseOrder.updatePurchaseOrder = (model, data) => {
        if (data.jobProgressId) model.jobProgressId = +data.jobProgressId;
        if (data.quotationId) model.quotationId = +data.quotationId;
        if (data.purchaseOrderUID) model.purchaseOrderUID = data.purchaseOrderUID;
        if (data.price) model.price = data.price;
        if (data.issueDate) model.issueDate = data.issueDate;
        if (data.reviewStatus) model.reviewStatus = data.reviewStatus;
        if (data.isIssued) model.isIssued = data.isIssued;

        return model.save();
    };
    PurchaseOrder.deletePurchaseOrder = (where) => {
        return PurchaseOrder.destroy({ where });
    };
    return PurchaseOrder;
};

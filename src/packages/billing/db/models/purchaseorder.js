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
            agentAccountAgencyId: DataTypes.INTEGER,
            partnerAccountAgencyId: DataTypes.INTEGER,
            partnerName: DataTypes.STRING,
            title: DataTypes.STRING,
            subTitle: DataTypes.STRING,
            costingRemarks: DataTypes.STRING,
            periodStart: DataTypes.INTEGER.UNSIGNED,
            periodEnd: DataTypes.INTEGER.UNSIGNED,
            quotationId: DataTypes.INTEGER,
            purchaseOrderUID: DataTypes.STRING,
            issueDate: DataTypes.INTEGER.UNSIGNED,
            reviewStatus: DataTypes.STRING,
            isIssued: DataTypes.BOOLEAN,
            remarks: DataTypes.STRING,
            subTotal: DataTypes.INTEGER,
            unitTerm: DataTypes.STRING,
            taxRate: DataTypes.INTEGER,
            tax: DataTypes.INTEGER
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
        if (data.quotationId) model.quotationId = +data.quotationId;
        if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
        if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
        if (data.partnerName) model.partnerName = data.partnerName;
        if (data.title) model.title = data.title;
        if (data.subTitle) model.subTitle = data.subTitle;
        if (data.costingRemarks) model.costingRemarks = data.costingRemarks;
        if (data.periodStart) model.periodStart = +data.periodStart;
        if (data.periodEnd) model.periodEnd = +data.periodEnd;
        if (data.purchaseOrderUID) model.purchaseOrderUID = data.purchaseOrderUID;
        if (data.issueDate) model.issueDate = +data.issueDate;
        if (data.reviewStatus) model.reviewStatus = data.reviewStatus;
        if (data.isIssued) model.isIssued = data.isIssued;
        if (data.remarks) model.remarks = data.remarks;
        if (data.subTotal) model.subTotal = +data.subTotal;
        if (data.unitTerm) model.unitTerm = data.unitTerm;
        if (data.taxRate) model.taxRate = +data.taxRate;
        if (data.tax) model.tax = +data.tax;

        return PurchaseOrder.create(model);
    };
    PurchaseOrder.updatePurchaseOrder = (model, data) => {
        if (data.quotationId) model.quotationId = +data.quotationId;
        if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
        if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
        if (data.partnerName) model.partnerName = data.partnerName;
        if (data.title) model.title = data.title;
        if (data.subTitle) model.subTitle = data.subTitle;
        if (data.costingRemarks) model.costingRemarks = data.costingRemarks;
        if (data.periodStart) model.periodStart = +data.periodStart;
        if (data.periodEnd) model.periodEnd = +data.periodEnd;
        if (data.purchaseOrderUID) model.purchaseOrderUID = data.purchaseOrderUID;
        if (data.issueDate) model.issueDate = +data.issueDate;
        if (data.reviewStatus) model.reviewStatus = data.reviewStatus;
        if (data.isIssued) model.isIssued = data.isIssued;
        if (data.remarks) model.remarks = data.remarks;
        if (data.subTotal) model.subTotal = +data.subTotal;
        if (data.unitTerm) model.unitTerm = data.unitTerm;
        if (data.taxRate) model.taxRate = +data.taxRate;
        if (data.tax) model.tax = +data.tax;

        return model.save();
    };
    PurchaseOrder.deletePurchaseOrder = (where) => {
        return PurchaseOrder.destroy({ where });
    };
    return PurchaseOrder;
};

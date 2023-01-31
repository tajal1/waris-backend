'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    quotationId: DataTypes.INTEGER,
    agentAccountAgencyId: DataTypes.INTEGER,
    partnerAccountAgencyId: DataTypes.INTEGER,
    partnerName: DataTypes.STRING,
    purchaseOrderUID: DataTypes.STRING,
    title: DataTypes.STRING,
    subTitle: DataTypes.STRING,
    subTotal: DataTypes.FLOAT,
    unitTerm: DataTypes.STRING,
    costingRemarks: DataTypes.TEXT,
    taxRate: DataTypes.FLOAT,
    tax: DataTypes.FLOAT,
    periodStart: DataTypes.DATE,
    periodEnd: DataTypes.DATE,
    issueDate: DataTypes.DATE,
    contractType: DataTypes.STRING,
    reviewStatus: DataTypes.ENUM('ok', 'negotiating', 'requesting', 'unconfirmed'),
    isIssued: DataTypes.BOOLEAN,
    remarks: DataTypes.TEXT
};

module.exports = (sequelize: any, DataTypes: any) => {
    class PurchaseOrder extends Model {
        static associate(models: any) {
            PurchaseOrder.hasMany(models.PurchaseOrderItem, {
                as: 'purchaseOrderItems',
                sourceKey: 'id',
                foreignKey: 'purchaseOrderId'
            });
            PurchaseOrder.belongsTo(models.Quotation, {
                as: 'quotation'
            });
        }

        public static getModelById(id: number, include?: any) {
            return PurchaseOrder.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return PurchaseOrder.findOne(query);
        }

        public static getModelCollection(query: any) {
            return PurchaseOrder.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.quotationId) model.quotationId = +data.quotationId;
            if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
            if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
            if (data.partnerName) model.partnerName = data.partnerName;
            if (data.purchaseOrderUID) model.purchaseOrderUID = data.purchaseOrderUID;
            if (data.title) model.title = data.title;
            if (data.subTitle) model.subTitle = data.subTitle;
            if (data.subTotal) model.subTotal = +data.subTotal;
            if (data.unitTerm) model.unitTerm = data.unitTerm;
            if (data.costingRemarks) model.costingRemarks = data.costingRemarks;
            if (data.taxRate) model.taxRate = +data.taxRate;
            if (data.tax) model.tax = +data.tax;
            if (data.periodStart) model.periodStart = data.periodStart;
            if (data.periodEnd) model.periodEnd = data.periodEnd;
            if (data.issueDate) model.issueDate = data.issueDate;
            if (data.contractType) model.contractType = data.contractType;
            if (data.reviewStatus) model.reviewStatus = data.reviewStatus;
            if ('isIssued' in data) model.isIssued = data.isIssued;
            if (data.remarks) model.remarks = data.remarks;

            return PurchaseOrder.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.quotationId) model.quotationId = +data.quotationId;
            if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
            if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
            if (data.partnerName) model.partnerName = data.partnerName;
            if (data.purchaseOrderUID) model.purchaseOrderUID = data.purchaseOrderUID;
            if (data.title) model.title = data.title;
            if (data.subTitle) model.subTitle = data.subTitle;
            if (data.subTotal) model.subTotal = +data.subTotal;
            if (data.unitTerm) model.unitTerm = data.unitTerm;
            if (data.costingRemarks) model.costingRemarks = data.costingRemarks;
            if (data.taxRate) model.taxRate = +data.taxRate;
            if (data.tax) model.tax = +data.tax;
            if (data.periodStart) model.periodStart = data.periodStart;
            if (data.periodEnd) model.periodEnd = data.periodEnd;
            if (data.issueDate) model.issueDate = data.issueDate;
            if (data.contractType) model.contractType = data.contractType;
            if (data.reviewStatus) model.reviewStatus = data.reviewStatus;
            if ('isIssued' in data) model.isIssued = data.isIssued;
            if (data.remarks) model.remarks = data.remarks;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return PurchaseOrder.destroy({ where, transaction });
        }
    }
    PurchaseOrder.init(Attributes, {
        sequelize,
        modelName: 'PurchaseOrder'
    });
    return PurchaseOrder;
};

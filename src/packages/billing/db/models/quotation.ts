'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    agencyId: DataTypes.INTEGER,
    jobId: DataTypes.INTEGER,
    agencyClientId: DataTypes.INTEGER,
    agentAccountAgencyId: DataTypes.INTEGER,
    partnerAccountAgencyIds: DataTypes.JSON,
    clientName: DataTypes.STRING,
    issuanceDate: DataTypes.DATE,
    isIssued: DataTypes.BOOLEAN,
    postCode: DataTypes.STRING,
    address: DataTypes.STRING,
    quotationUID: DataTypes.STRING,
    subject: DataTypes.STRING,
    validUntil: DataTypes.DATE,
    estSubTotal: DataTypes.FLOAT,
    unitTerm: DataTypes.STRING,
    costingRemarks: DataTypes.TEXT,
    taxRate: DataTypes.FLOAT,
    tax: DataTypes.FLOAT,
    remarks: DataTypes.TEXT,
    contractType: DataTypes.STRING,
    contractPeriodStart: DataTypes.DATE,
    contractPeriodEnd: DataTypes.DATE,
    reviewStatus: DataTypes.ENUM('OK', 'NEGOTIATING', 'REQUESTING', 'UNCONFIRMED'),
    isArchived: DataTypes.BOOLEAN
};

module.exports = (sequelize: any, DataTypes: any) => {
    class Quotation extends Model {
        static associate(models: any) {
            Quotation.hasMany(models.SaleBill, {
                as: 'saleBills',
                sourceKey: 'id',
                foreignKey: 'quotationId'
            });
            Quotation.hasMany(models.PurchaseOrder, {
                as: 'purchaseOrders',
                sourceKey: 'id',
                foreignKey: 'quotationId'
            });
            Quotation.hasMany(models.QuotationItem, {
                as: 'quotationItems',
                sourceKey: 'id',
                foreignKey: 'quotationId'
            });
        }

        public static getModelById(id: number, include?: any) {
            return Quotation.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return Quotation.findOne(query);
        }

        public static getModelCollection(query: any) {
            return Quotation.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.jobId) model.jobId = +data.jobId;
            if (data.agencyClientId) model.agencyClientId = +data.agencyClientId;
            if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
            if (data.partnerAccountAgencyIds) model.partnerAccountAgencyIds = data.partnerAccountAgencyIds;
            if (data.clientName) model.clientName = data.clientName;
            if (data.issuanceDate) model.issuanceDate = data.issuanceDate;
            if ('isIssued' in data) model.isIssued = data.isIssued;
            if (data.postCode) model.postCode = data.postCode;
            if (data.address) model.address = data.address;
            if (data.quotationUID) model.quotationUID = data.quotationUID;
            if (data.subject) model.subject = data.subject;
            if (data.validUntil) model.validUntil = data.validUntil;
            if (data.estSubTotal) model.estSubTotal = +data.estSubTotal;
            if (data.unitTerm) model.unitTerm = data.unitTerm;
            if (data.costingRemarks) model.costingRemarks = data.costingRemarks;
            if (data.taxRate) model.taxRate = +data.taxRate;
            if (data.tax) model.tax = +data.tax;
            if (data.remarks) model.remarks = data.remarks;
            if (data.contractType) model.contractType = data.contractType;
            if (data.contractPeriodStart) model.contractPeriodStart = data.contractPeriodStart;
            if (data.contractPeriodEnd) model.contractPeriodEnd = data.contractPeriodEnd;
            if (data.reviewStatus) model.reviewStatus = data.reviewStatus;
            if ('isArchived' in data) model.isArchived = data.isArchived;

            return Quotation.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.jobId) model.jobId = +data.jobId;
            if (data.agencyClientId) model.agencyClientId = +data.agencyClientId;
            if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
            if (data.partnerAccountAgencyIds) model.partnerAccountAgencyIds = data.partnerAccountAgencyIds;
            if (data.clientName) model.clientName = data.clientName;
            if (data.issuanceDate) model.issuanceDate = data.issuanceDate;
            if ('isIssued' in data) model.isIssued = data.isIssued;
            if (data.postCode) model.postCode = data.postCode;
            if (data.address) model.address = data.address;
            if (data.quotationUID) model.quotationUID = data.quotationUID;
            if (data.subject) model.subject = data.subject;
            if (data.validUntil) model.validUntil = data.validUntil;
            if (data.estSubTotal) model.estSubTotal = +data.estSubTotal;
            if (data.unitTerm) model.unitTerm = data.unitTerm;
            if (data.costingRemarks) model.costingRemarks = data.costingRemarks;
            if (data.taxRate) model.taxRate = +data.taxRate;
            if (data.tax) model.tax = +data.tax;
            if (data.remarks) model.remarks = data.remarks;
            if (data.contractType) model.contractType = data.contractType;
            if (data.contractPeriodStart) model.contractPeriodStart = data.contractPeriodStart;
            if (data.contractPeriodEnd) model.contractPeriodEnd = data.contractPeriodEnd;
            if (data.reviewStatus) model.reviewStatus = data.reviewStatus;
            if ('isArchived' in data) model.isArchived = data.isArchived;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return Quotation.destroy({ where, transaction });
        }
    }
    Quotation.init(Attributes, {
        sequelize,
        modelName: 'Quotation'
    });
    return Quotation;
};

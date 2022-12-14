'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class Quotation extends Model {
        static associate(models) {
            Quotation.hasMany(models.SaleBill, { as: 'saleBills', sourceKey: 'id', foreignKey: 'quotationId' });
            Quotation.hasMany(models.QuotationItem, { as: 'quotationItems', sourceKey: 'id' });
            Quotation.hasMany(models.PurchaseOrder, {
                as: 'purchaseOrders',
                sourceKey: 'id',
                foreignKey: 'quotationId'
            });
        }
    }
    Quotation.init(
        {
            partnerAccountAgencyId: DataTypes.INTEGER,
            agentAccountAgencyId: DataTypes.INTEGER,
            partnerAccountAgencyIds: DataTypes.STRING,
            clientName: DataTypes.STRING,
            unitTerm: DataTypes.STRING,
            costingRemarks: DataTypes.STRING,
            contractType: DataTypes.STRING,
            isArchived: DataTypes.INTEGER,
            agencyId: DataTypes.INTEGER,
            jobId: DataTypes.INTEGER,
            agencyClientId: DataTypes.INTEGER,
            issuanceDate: DataTypes.INTEGER.UNSIGNED,
            isIssued: DataTypes.BOOLEAN,
            postCode: DataTypes.STRING,
            address: DataTypes.STRING,
            quotationUID: DataTypes.STRING,
            subject: DataTypes.STRING,
            validUntil: DataTypes.INTEGER.UNSIGNED,
            estSubTotal: DataTypes.INTEGER,
            remarks: DataTypes.STRING,
            contractPeriodStart: DataTypes.INTEGER.UNSIGNED,
            contractPeriodEnd: DataTypes.INTEGER.UNSIGNED,
            reviewStatus: DataTypes.STRING,
            taxRate: DataTypes.INTEGER,
            tax: DataTypes.INTEGER
        },
        {
            sequelize,
            modelName: 'Quotation'
        }
    );
    Quotation.getQuotationById = (id, include = null) => {
        return Quotation.findByPk(id, { include });
    };
    Quotation.getQuotation = (query) => {
        return Quotation.findOne(query);
    };
    Quotation.getQuotations = (query) => {
        return Quotation.findAndCountAll(query);
    };
    Quotation.createQuotation = (data) => {
        const model = {};
        if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
        if (data.partnerAccountAgencyIds) model.partnerAccountAgencyIds = data.partnerAccountAgencyIds;
        if (data.clientName) model.clientName = data.clientName;
        if (data.unitTerm) model.unitTerm = data.unitTerm;
        if (data.costingRemarks) model.costingRemarks = data.costingRemarks;
        if (data.contractType) model.contractType = data.contractType;
        if (data.isArchived) model.isArchived = +data.isArchived;
        if (data.jobId) model.jobId = +data.jobId;
        if (data.agencyClientId) model.agencyClientId = +data.agencyClientId;
        if (data.issuanceDate) model.issuanceDate = +data.issuanceDate;
        if (data.isIssued) model.isIssued = data.isIssued;
        if (data.postCode) model.postCode = data.postCode;
        if (data.address) model.address = data.address;
        if (data.quotationUID) model.quotationUID = data.quotationUID;
        if (data.subject) model.subject = data.subject;
        if (data.validUntil) model.validUntil = +data.validUntil;
        if (data.estSubTotal) model.estSubTotal = +data.estSubTotal;
        if (data.remarks) model.remarks = data.remarks;
        if (data.contractPeriodStart) model.contractPeriodStart = +data.contractPeriodStart;
        if (data.contractPeriodEnd) model.contractPeriodEnd = +data.contractPeriodEnd;
        if (data.reviewStatus) model.reviewStatus = data.reviewStatus;
        if (data.taxRate) model.taxRate = +data.taxRate;
        if (data.tax) model.tax = +data.tax;

        return Quotation.create(model);
    };
    Quotation.updateQuotation = (model, data) => {
        if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.jobId) model.jobId = +data.jobId;
        if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
        if (data.partnerAccountAgencyIds) model.partnerAccountAgencyIds = data.partnerAccountAgencyIds;
        if (data.clientName) model.clientName = data.clientName;
        if (data.unitTerm) model.unitTerm = data.unitTerm;
        if (data.costingRemarks) model.costingRemarks = data.costingRemarks;
        if (data.contractType) model.contractType = data.contractType;
        if (data.isArchived) model.isArchived = +data.isArchived;
        if (data.agencyClientId) model.agencyClientId = +data.agencyClientId;
        if (data.issuanceDate) model.issuanceDate = +data.issuanceDate;
        if (data.isIssued) model.isIssued = data.isIssued;
        if (data.postCode) model.postCode = data.postCode;
        if (data.address) model.address = data.address;
        if (data.quotationUID) model.quotationUID = data.quotationUID;
        if (data.subject) model.subject = data.subject;
        if (data.validUntil) model.validUntil = +data.validUntil;
        if (data.estSubTotal) model.estSubTotal = +data.estSubTotal;
        if (data.remarks) model.remarks = data.remarks;
        if (data.contractPeriodStart) model.contractPeriodStart = +data.contractPeriodStart;
        if (data.contractPeriodEnd) model.contractPeriodEnd = +data.contractPeriodEnd;
        if (data.reviewStatus) model.reviewStatus = data.reviewStatus;
        if (data.taxRate) model.taxRate = +data.taxRate;
        if (data.tax) model.tax = +data.tax;

        return model.save();
    };
    Quotation.deleteQuotation = (where) => {
        return Quotation.destroy({ where });
    };
    return Quotation;
};

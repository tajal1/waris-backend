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
            Quotation.belongsTo(models.Contract, { as: 'contract' });
        }
    }
    Quotation.init(
        {
            contractId: DataTypes.INTEGER,
            partnerAccountAgencyId: DataTypes.INTEGER,
            agencyId: DataTypes.INTEGER,
            jobId: DataTypes.INTEGER,
            agencyClientId: DataTypes.INTEGER,
            issuanceDate: DataTypes.DATE,
            isIssued: DataTypes.BOOLEAN,
            postCode: DataTypes.STRING,
            address: DataTypes.STRING,
            quotationUID: DataTypes.STRING,
            subject: DataTypes.STRING,
            validUntil: DataTypes.DATE,
            estCost: DataTypes.STRING,
            remarks: DataTypes.STRING,
            contractPeriodStart: DataTypes.DATE,
            contractPeriodEnd: DataTypes.DATE,
            reviewStatus: DataTypes.STRING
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
        if (data.contractId) model.contractId = +data.contractId;
        if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.jobId) model.jobId = +data.jobId;
        if (data.agencyClientId) model.agencyClientId = +data.agencyClientId;
        if (data.issuanceDate) model.issuanceDate = data.issuanceDate;
        if (data.isIssued) model.isIssued = data.isIssued;
        if (data.postCode) model.postCode = data.postCode;
        if (data.address) model.address = data.address;
        if (data.quotationUID) model.quotationUID = data.quotationUID;
        if (data.subject) model.subject = data.subject;
        if (data.validUntil) model.validUntil = data.validUntil;
        if (data.estCost) model.estCost = data.estCost;
        if (data.remarks) model.remarks = data.remarks;
        if (data.contractPeriodStart) model.contractPeriodStart = data.contractPeriodStart;
        if (data.contractPeriodEnd) model.contractPeriodEnd = data.contractPeriodEnd;
        if (data.reviewStatus) model.reviewStatus = data.reviewStatus;

        return Quotation.create(model);
    };
    Quotation.updateQuotation = (model, data) => {
        if (data.contractId) model.contractId = +data.contractId;
        if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.jobId) model.jobId = +data.jobId;
        if (data.agencyClientId) model.agencyClientId = +data.agencyClientId;
        if (data.issuanceDate) model.issuanceDate = data.issuanceDate;
        if (data.isIssued) model.isIssued = data.isIssued;
        if (data.postCode) model.postCode = data.postCode;
        if (data.address) model.address = data.address;
        if (data.quotationUID) model.quotationUID = data.quotationUID;
        if (data.subject) model.subject = data.subject;
        if (data.validUntil) model.validUntil = data.validUntil;
        if (data.estCost) model.estCost = data.estCost;
        if (data.remarks) model.remarks = data.remarks;
        if (data.contractPeriodStart) model.contractPeriodStart = data.contractPeriodStart;
        if (data.contractPeriodEnd) model.contractPeriodEnd = data.contractPeriodEnd;
        if (data.reviewStatus) model.reviewStatus = data.reviewStatus;

        return model.save();
    };
    Quotation.deleteQuotation = (where) => {
        return Quotation.destroy({ where });
    };
    return Quotation;
};

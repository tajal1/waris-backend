'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class OperationBill extends Model {
        static associate(models) {
            OperationBill.hasMany(models.OperationBillItem, {
                as: 'operationBillItems',
                sourceKey: 'id',
                foreignKey: 'operationBillId'
            });
            OperationBill.hasMany(models.PartnerInvoiceOperationBill, {
                as: 'partnerInvoiceOperationBills',
                sourceKey: 'id',
                foreignKey: 'operationBillId'
            });
        }
    }
    OperationBill.init(
        {
            contractId: DataTypes.INTEGER,
            partnerAccountAgencyId: DataTypes.INTEGER,
            agencyId: DataTypes.INTEGER,
            jobId: DataTypes.INTEGER,
            agencyClientId: DataTypes.INTEGER,
            operationBillUID: DataTypes.STRING,
            withholdingTaxRates: DataTypes.STRING,
            isDraft: DataTypes.BOOLEAN,
            opsReportFileURL: DataTypes.STRING,
            filingDate: DataTypes.INTEGER.UNSIGNED,
            opsPeriodStart: DataTypes.INTEGER.UNSIGNED,
            opsPeriodEnd: DataTypes.INTEGER.UNSIGNED,
            reviewStatus: DataTypes.STRING,
            remarks: DataTypes.STRING,
            isNoConsumptionTax: DataTypes.BOOLEAN,
            isNoWithholdingTax: DataTypes.BOOLEAN,
            file: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'OperationBill'
        }
    );
    OperationBill.getOperationBillById = (id, include = null) => {
        return OperationBill.findByPk(id, { include });
    };
    OperationBill.getOperationBill = (query) => {
        return OperationBill.findOne(query);
    };
    OperationBill.getOperationBills = (query) => {
        return OperationBill.findAndCountAll(query);
    };
    OperationBill.createOperationBill = (data) => {
        const model = {};
        if (data.contractId) model.contractId = +data.contractId;
        if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.jobId) model.jobId = +data.jobId;
        if (data.agencyClientId) model.agencyClientId = +data.agencyClientId;
        if (data.operationBillUID) model.operationBillUID = data.operationBillUID;
        if (data.isDraft) model.isDraft = data.isDraft;
        if (data.withholdingTaxRates) model.withholdingTaxRates = data.withholdingTaxRates;
        if (data.opsReportFileURL) model.opsReportFileURL = data.opsReportFileURL;
        if (data.filingDate) model.filingDate = +data.filingDate;
        if (data.opsPeriodStart) model.opsPeriodStart = +data.opsPeriodStart;
        if (data.opsPeriodEnd) model.opsPeriodEnd = +data.opsPeriodEnd;
        if (data.reviewStatus) model.reviewStatus = data.reviewStatus;
        if (data.remarks) model.remarks = data.remarks;
        if (data.isNoConsumptionTax) model.isNoConsumptionTax = data.isNoConsumptionTax;
        if (data.isNoWithholdingTax) model.isNoWithholdingTax = data.isNoWithholdingTax;
        if (data.file) model.file = data.file;

        return OperationBill.create(model);
    };
    OperationBill.updateOperationBill = (model, data) => {
        if (data.contractId) model.contractId = +data.contractId;
        if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.withholdingTaxRates) model.withholdingTaxRates = data.withholdingTaxRates;
        if (data.jobId) model.jobId = +data.jobId;
        if (data.agencyClientId) model.agencyClientId = +data.agencyClientId;
        if (data.operationBillUID) model.operationBillUID = data.operationBillUID;
        if (data.isDraft) model.isDraft = data.isDraft;
        if (data.opsReportFileURL) model.opsReportFileURL = data.opsReportFileURL;
        if (data.filingDate) model.filingDate = +data.filingDate;
        if (data.opsPeriodStart) model.opsPeriodStart = +data.opsPeriodStart;
        if (data.opsPeriodEnd) model.opsPeriodEnd = +data.opsPeriodEnd;
        if (data.reviewStatus) model.reviewStatus = data.reviewStatus;
        if (data.remarks) model.remarks = data.remarks;
        if (data.isNoConsumptionTax) model.isNoConsumptionTax = data.isNoConsumptionTax;
        if (data.isNoWithholdingTax) model.isNoWithholdingTax = data.isNoWithholdingTax;
        if (data.file) model.file = data.file;

        return model.save();
    };
    OperationBill.deleteOperationBill = (where) => {
        return OperationBill.destroy({ where });
    };
    return OperationBill;
};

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
            partnerAccountAgencyId: DataTypes.INTEGER,
            agencyId: DataTypes.INTEGER,
            jobId: DataTypes.INTEGER,
            withholdingTaxRates: DataTypes.STRING,
            isDraft: DataTypes.BOOLEAN,
            opsReportFileURL: DataTypes.STRING,
            filingDate: DataTypes.DATE,
            opsPeriodStart: DataTypes.DATE,
            opsPeriodEnd: DataTypes.DATE,
            reviewStatus: DataTypes.STRING,
            remarks: DataTypes.STRING,
            isNoConsumptionTax: DataTypes.BOOLEAN,
            isNoWithholdingTax: DataTypes.BOOLEAN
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
        if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.jobId) model.jobId = +data.jobId;
        if (data.isDraft) model.isDraft = data.isDraft;
        if (data.withholdingTaxRates) model.withholdingTaxRates = data.withholdingTaxRates;
        if (data.opsReportFileURL) model.opsReportFileURL = data.opsReportFileURL;
        if (data.filingDate) model.filingDate = data.filingDate;
        if (data.opsPeriodStart) model.opsPeriodStart = data.opsPeriodStart;
        if (data.opsPeriodEnd) model.opsPeriodEnd = data.opsPeriodEnd;
        if (data.reviewStatus) model.reviewStatus = data.reviewStatus;
        if (data.remarks) model.remarks = data.remarks;
        if (data.isNoConsumptionTax) model.isNoConsumptionTax = data.isNoConsumptionTax;
        if (data.isNoWithholdingTax) model.isNoWithholdingTax = data.isNoWithholdingTax;

        return OperationBill.create(model);
    };
    OperationBill.updateOperationBill = (model, data) => {
        if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.withholdingTaxRates) model.withholdingTaxRates = data.withholdingTaxRates;
        if (data.jobId) model.jobId = +data.jobId;
        if (data.isDraft) model.isDraft = data.isDraft;
        if (data.opsReportFileURL) model.opsReportFileURL = data.opsReportFileURL;
        if (data.filingDate) model.filingDate = data.filingDate;
        if (data.opsPeriodStart) model.opsPeriodStart = data.opsPeriodStart;
        if (data.opsPeriodEnd) model.opsPeriodEnd = data.opsPeriodEnd;
        if (data.reviewStatus) model.reviewStatus = data.reviewStatus;
        if (data.remarks) model.remarks = data.remarks;
        if (data.isNoConsumptionTax) model.isNoConsumptionTax = data.isNoConsumptionTax;
        if (data.isNoWithholdingTax) model.isNoWithholdingTax = data.isNoWithholdingTax;

        return model.save();
    };
    OperationBill.deleteOperationBill = (where) => {
        return OperationBill.destroy({ where });
    };
    return OperationBill;
};

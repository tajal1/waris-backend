'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    contractId: DataTypes.INTEGER,
    partnerAccountAgencyId: DataTypes.INTEGER,
    agencyId: DataTypes.INTEGER,
    jobId: DataTypes.INTEGER,
    agencyClientId: DataTypes.INTEGER,
    operationBillUID: DataTypes.STRING,
    isDraft: DataTypes.BOOLEAN,
    opsReportFileURL: DataTypes.STRING,
    filingDate: DataTypes.DATE,
    opsPeriodStart: DataTypes.DATE,
    opsPeriodEnd: DataTypes.DATE,
    reviewStatus: DataTypes.ENUM('OK', 'NG', 'UNCONFIRMED'),
    remarks: DataTypes.TEXT,
    isNoConsumptionTax: DataTypes.BOOLEAN,
    isNoWithholdingTax: DataTypes.BOOLEAN,
    withholdingTaxRates: DataTypes.JSON,
    file: DataTypes.STRING
};

module.exports = (sequelize: any, DataTypes: any) => {
    class OperationBill extends Model {
        static associate(models: any) {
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

        public static getModelById(id: number, include?: any) {
            return OperationBill.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return OperationBill.findOne(query);
        }

        public static getModelCollection(query: any) {
            return OperationBill.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.contractId) model.contractId = +data.contractId;
            if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.jobId) model.jobId = +data.jobId;
            if (data.agencyClientId) model.agencyClientId = +data.agencyClientId;
            if (data.operationBillUID) model.operationBillUID = data.operationBillUID;
            if ('isDraft' in data) model.isDraft = data.isDraft;
            if (data.opsReportFileURL) model.opsReportFileURL = data.opsReportFileURL;
            if (data.filingDate) model.filingDate = data.filingDate;
            if (data.opsPeriodStart) model.opsPeriodStart = data.opsPeriodStart;
            if (data.opsPeriodEnd) model.opsPeriodEnd = data.opsPeriodEnd;
            if (data.reviewStatus) model.reviewStatus = data.reviewStatus;
            if (data.remarks) model.remarks = data.remarks;
            if ('isNoConsumptionTax' in data) model.isNoConsumptionTax = data.isNoConsumptionTax;
            if ('isNoWithholdingTax' in data) model.isNoWithholdingTax = data.isNoWithholdingTax;
            if (data.withholdingTaxRates) model.withholdingTaxRates = data.withholdingTaxRates;
            if (data.file) model.file = data.file;

            return OperationBill.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.contractId) model.contractId = +data.contractId;
            if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.jobId) model.jobId = +data.jobId;
            if (data.agencyClientId) model.agencyClientId = +data.agencyClientId;
            if (data.operationBillUID) model.operationBillUID = data.operationBillUID;
            if ('isDraft' in data) model.isDraft = data.isDraft;
            if (data.opsReportFileURL) model.opsReportFileURL = data.opsReportFileURL;
            if (data.filingDate) model.filingDate = data.filingDate;
            if (data.opsPeriodStart) model.opsPeriodStart = data.opsPeriodStart;
            if (data.opsPeriodEnd) model.opsPeriodEnd = data.opsPeriodEnd;
            if (data.reviewStatus) model.reviewStatus = data.reviewStatus;
            if (data.remarks) model.remarks = data.remarks;
            if ('isNoConsumptionTax' in data) model.isNoConsumptionTax = data.isNoConsumptionTax;
            if ('isNoWithholdingTax' in data) model.isNoWithholdingTax = data.isNoWithholdingTax;
            if (data.withholdingTaxRates) model.withholdingTaxRates = data.withholdingTaxRates;
            if (data.file) model.file = data.file;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return OperationBill.destroy({ where, transaction });
        }
    }
    OperationBill.init(Attributes, {
        sequelize,
        modelName: 'OperationBill'
    });
    return OperationBill;
};

'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class Contract extends Model {
        static associate(models) {
            Contract.hasMany(models.Quotation, { as: 'quotations', sourceKey: 'id', foreignKey: 'contractId' });
            Contract.hasMany(models.OperationBill, {
                as: 'operationBills',
                sourceKey: 'id',
                foreignKey: 'contractId'
            });
        }
    }
    Contract.init(
        {
            jobProgressId: DataTypes.INTEGER,
            contractType: DataTypes.STRING,
            contractDate: DataTypes.DATE,
            opsPeriodStart: DataTypes.DATE,
            opsPeriodEnd: DataTypes.DATE,
            isFortyDayPriorAlert: DataTypes.BOOLEAN,
            alertDate: DataTypes.DATE,
            rewardUnit: DataTypes.STRING,
            rewardPrice: DataTypes.STRING,
            manHours: DataTypes.INTEGER,
            opsDetails: DataTypes.STRING,
            isExpensePayment: DataTypes.BOOLEAN,
            businessMemo: DataTypes.STRING,
            shouldCheckOpsReport: DataTypes.BOOLEAN,
            isNoWithholdingTax: DataTypes.BOOLEAN,
            billingMemo: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'Contract'
        }
    );
    Contract.getContractById = (id, include = null) => {
        return Contract.findByPk(id, { include });
    };
    Contract.getContract = (query) => {
        return Contract.findOne(query);
    };
    Contract.getContracts = (query) => {
        return Contract.findAndCountAll(query);
    };
    Contract.createContract = (data) => {
        const model = {};
        if (data.jobProgressId) model.jobProgressId = +data.jobProgressId;
        if (data.contractType) model.contractType = data.contractType;
        if (data.contractDate) model.contractDate = data.contractDate;
        if (data.opsPeriodStart) model.opsPeriodStart = data.opsPeriodStart;
        if (data.opsPeriodEnd) model.opsPeriodEnd = data.opsPeriodEnd;
        if (data.isFortyDayPriorAlert) model.isFortyDayPriorAlert = data.isFortyDayPriorAlert;
        if (data.alertDate) model.alertDate = data.alertDate;
        if (data.rewardUnit) model.rewardUnit = data.rewardUnit;
        if (data.rewardPrice) model.rewardPrice = data.rewardPrice;
        if (data.manHours) model.manHours = +data.manHours;
        if (data.opsDetails) model.opsDetails = data.opsDetails;
        if (data.isExpensePayment) model.isExpensePayment = data.isExpensePayment;
        if (data.businessMemo) model.businessMemo = data.businessMemo;
        if (data.shouldCheckOpsReport) model.shouldCheckOpsReport = data.shouldCheckOpsReport;
        if (data.isNoWithholdingTax) model.isNoWithholdingTax = data.isNoWithholdingTax;
        if (data.billingMemo) model.billingMemo = data.billingMemo;

        return Contract.create(model);
    };
    Contract.updateContract = (model, data) => {
        if (data.jobProgressId) model.jobProgressId = +data.jobProgressId;
        if (data.contractType) model.contractType = data.contractType;
        if (data.contractDate) model.contractDate = data.contractDate;
        if (data.opsPeriodStart) model.opsPeriodStart = data.opsPeriodStart;
        if (data.opsPeriodEnd) model.opsPeriodEnd = data.opsPeriodEnd;
        if (data.isFortyDayPriorAlert) model.isFortyDayPriorAlert = data.isFortyDayPriorAlert;
        if (data.alertDate) model.alertDate = data.alertDate;
        if (data.rewardUnit) model.rewardUnit = data.rewardUnit;
        if (data.rewardPrice) model.rewardPrice = data.rewardPrice;
        if (data.manHours) model.manHours = +data.manHours;
        if (data.opsDetails) model.opsDetails = data.opsDetails;
        if (data.isExpensePayment) model.isExpensePayment = data.isExpensePayment;
        if (data.businessMemo) model.businessMemo = data.businessMemo;
        if (data.shouldCheckOpsReport) model.shouldCheckOpsReport = data.shouldCheckOpsReport;
        if (data.isNoWithholdingTax) model.isNoWithholdingTax = data.isNoWithholdingTax;
        if (data.billingMemo) model.billingMemo = data.billingMemo;

        return model.save();
    };
    Contract.deleteContract = (where) => {
        return Contract.destroy({ where });
    };
    return Contract;
};

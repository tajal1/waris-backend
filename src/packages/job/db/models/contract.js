'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class Contract extends Model {
        static associate(models) {
            Contract.belongsTo(models.JobProgress, { as: 'jobProgress' });
        }
    }
    Contract.init(
        {
            jobProgressId: DataTypes.INTEGER,
            contractType: DataTypes.STRING,
            rewardUnitRemarks: DataTypes.STRING,
            isPhysicalWork: DataTypes.INTEGER,
            isBelowSixMonthsWork: DataTypes.INTEGER,
            cannotRetireUntilDate: DataTypes.DATE,
            contractOpsType: DataTypes.STRING,
            contractDate: DataTypes.DATE,
            opsPeriodStart: DataTypes.INTEGER,
            opsPeriodEnd: DataTypes.DATE,
            isFortyDayPriorAlert: DataTypes.INTEGER,
            alertDate: DataTypes.DATE,
            rewordUnit: DataTypes.STRING,
            rewordUnitRemarks: DataTypes.STRING,
            rewardPrice: DataTypes.NUMBER,
            manHours: DataTypes.INTEGER,
            opsDetails: DataTypes.STRING,
            isExpensePayment: DataTypes.INTEGER,
            businessMemo: DataTypes.STRING,
            shouldCheckOpsReport: DataTypes.INTEGER,
            isNoWithholdingTax: DataTypes.INTEGER,
            isDirectEmployment: DataTypes.INTEGER,
            isPhysicallyEmployment: DataTypes.INTEGER,
            billingMemo: DataTypes.STRING,
            isBelowSixMonthWork: DataTypes.INTEGER,
            canNotRetirUnitDate: DataTypes.DATE,
            retirementDate: DataTypes.DATE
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
        if (data.rewardUnitRemarks) model.rewardUnitRemarks = data.rewardUnitRemarks;
        if (data.isPhysicalWork) model.isPhysicalWork = +data.isPhysicalWork;
        if (data.isBelowSixMonthsWork) model.isBelowSixMonthsWork = +data.isBelowSixMonthsWork;
        if (data.cannotRetireUntilDate) model.cannotRetireUntilDate = data.cannotRetireUntilDate;
        if (data.contractOpsType) model.contractOpsType = data.contractOpsType;
        if (data.contractDate) model.contractDate = data.contractDate;
        if (data.opsPeriodStart) model.opsPeriodStart = +data.opsPeriodStart;
        if (data.opsPeriodEnd) model.opsPeriodEnd = data.opsPeriodEnd;
        if (data.isFortyDayPriorAlert) model.isFortyDayPriorAlert = +data.isFortyDayPriorAlert;
        if (data.alertDate) model.alertDate = data.alertDate;
        if (data.rewordUnit) model.rewordUnit = data.rewordUnit;
        if (data.rewordUnitRemarks) model.rewordUnitRemarks = data.rewordUnitRemarks;
        if (data.rewardPrice) model.rewardPrice = +data.rewardPrice;
        if (data.manHours) model.manHours = +data.manHours;
        if (data.opsDetails) model.opsDetails = data.opsDetails;
        if (data.isExpensePayment) model.isExpensePayment = +data.isExpensePayment;
        if (data.businessMemo) model.businessMemo = data.businessMemo;
        if (data.shouldCheckOpsReport) model.shouldCheckOpsReport = +data.shouldCheckOpsReport;
        if (data.isNoWithholdingTax) model.isNoWithholdingTax = +data.isNoWithholdingTax;
        if (data.isDirectEmployment) model.isDirectEmployment = +data.isDirectEmployment;
        if (data.isPhysicallyEmployment) model.isPhysicallyEmployment = +data.isPhysicallyEmployment;
        if (data.billingMemo) model.billingMemo = data.billingMemo;
        if (data.isBelowSixMonthWork) model.isBelowSixMonthWork = +data.isBelowSixMonthWork;
        if (data.canNotRetirUnitDate) model.canNotRetirUnitDate = data.canNotRetirUnitDate;
        if (data.retirementDate) model.retirementDate = data.retirementDate;

        return Contract.create(model);
    };
    Contract.updateContract = (model, data) => {
        if (data.jobProgressId) model.jobProgressId = +data.jobProgressId;
        if (data.contractType) model.contractType = data.contractType;
        if (data.rewardUnitRemarks) model.rewardUnitRemarks = data.rewardUnitRemarks;
        if (data.isPhysicalWork) model.isPhysicalWork = +data.isPhysicalWork;
        if (data.isBelowSixMonthsWork) model.isBelowSixMonthsWork = +data.isBelowSixMonthsWork;
        if (data.cannotRetireUntilDate) model.cannotRetireUntilDate = data.cannotRetireUntilDate;
        if (data.contractOpsType) model.contractOpsType = data.contractOpsType;
        if (data.contractDate) model.contractDate = data.contractDate;
        if (data.opsPeriodStart) model.opsPeriodStart = +data.opsPeriodStart;
        if (data.opsPeriodEnd) model.opsPeriodEnd = data.opsPeriodEnd;
        if (data.isFortyDayPriorAlert) model.isFortyDayPriorAlert = +data.isFortyDayPriorAlert;
        if (data.alertDate) model.alertDate = data.alertDate;
        if (data.rewordUnit) model.rewordUnit = data.rewordUnit;
        if (data.rewordUnitRemarks) model.rewordUnitRemarks = data.rewordUnitRemarks;
        if (data.rewardPrice) model.rewardPrice = +data.rewardPrice;
        if (data.manHours) model.manHours = +data.manHours;
        if (data.opsDetails) model.opsDetails = data.opsDetails;
        if (data.isExpensePayment) model.isExpensePayment = +data.isExpensePayment;
        if (data.businessMemo) model.businessMemo = data.businessMemo;
        if (data.shouldCheckOpsReport) model.shouldCheckOpsReport = +data.shouldCheckOpsReport;
        if (data.isNoWithholdingTax) model.isNoWithholdingTax = +data.isNoWithholdingTax;
        if (data.isDirectEmployment) model.isDirectEmployment = +data.isDirectEmployment;
        if (data.isPhysicallyEmployment) model.isPhysicallyEmployment = +data.isPhysicallyEmployment;
        if (data.billingMemo) model.billingMemo = data.billingMemo;
        if (data.isBelowSixMonthWork) model.isBelowSixMonthWork = +data.isBelowSixMonthWork;
        if (data.canNotRetirUnitDate) model.canNotRetirUnitDate = data.canNotRetirUnitDate;
        if (data.retirementDate) model.retirementDate = data.retirementDate;

        return model.save();
    };
    Contract.deleteContract = (where) => {
        return Contract.destroy({ where });
    };
    return Contract;
};

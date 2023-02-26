'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    jobProgressId: DataTypes.INTEGER,
    partnerContractIntentionId: DataTypes.INTEGER,
    contractType: DataTypes.ENUM('fulltime', 'contract', 'dispatch', 'subcontracting'),
    contractOpsType: DataTypes.ENUM('intro', 'innom', 're-outsource', 'planning-orders', 'others'),
    contractDate: DataTypes.DATE,
    opsPeriodStart: DataTypes.DATE,
    opsPeriodEnd: DataTypes.DATE,
    isFortyDayPriorAlert: DataTypes.BOOLEAN,
    alertDate: DataTypes.DATE,
    rewardUnit: DataTypes.ENUM('annual', 'monthly', 'daily', 'hourly'),
    rewardUnitRemarks: DataTypes.STRING,
    rewardPrice: DataTypes.FLOAT,
    manHoursUnit: DataTypes.STRING,
    manHours: DataTypes.INTEGER,
    opsDetails: DataTypes.TEXT,
    isExpensePayment: DataTypes.BOOLEAN,
    businessMemo: DataTypes.TEXT,
    shouldCheckOpsReport: DataTypes.BOOLEAN,
    isNoWithholdingTax: DataTypes.BOOLEAN,
    isDirectEmployment: DataTypes.BOOLEAN,
    isPhysicalWork: DataTypes.BOOLEAN,
    billingMemo: DataTypes.TEXT,
    isBelowSixMonthsWork: DataTypes.BOOLEAN,
    cannotRetireUntilDate: DataTypes.DATE,
    retirementDate: DataTypes.DATE
};

module.exports = (sequelize: any, DataTypes: any) => {
    class Contract extends Model {
        static associate(models: any) {
            Contract.hasMany(models.ContractMemo, {
                as: 'contractMemos',
                sourceKey: 'id',
                foreignKey: 'contractId'
            });
            Contract.belongsTo(models.JobProgress, {
                as: 'jobProgress'
            });
            Contract.belongsTo(models.PartnerContractIntention, {
                as: 'partnerContractIntention'
            });
        }

        public static getModelById(id: number, include?: any) {
            return Contract.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return Contract.findOne(query);
        }

        public static getModelCollection(query: any) {
            return Contract.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.jobProgressId) model.jobProgressId = +data.jobProgressId;
            if (data.partnerContractIntentionId) model.partnerContractIntentionId = +data.partnerContractIntentionId;
            if (data.contractType) model.contractType = data.contractType;
            if (data.contractOpsType) model.contractOpsType = data.contractOpsType;
            if (data.contractDate) model.contractDate = data.contractDate;
            if (data.opsPeriodStart) model.opsPeriodStart = data.opsPeriodStart;
            if (data.opsPeriodEnd) model.opsPeriodEnd = data.opsPeriodEnd;
            if ('isFortyDayPriorAlert' in data) model.isFortyDayPriorAlert = data.isFortyDayPriorAlert;
            if (data.alertDate) model.alertDate = data.alertDate;
            if (data.rewardUnit) model.rewardUnit = data.rewardUnit;
            if (data.rewardUnitRemarks) model.rewardUnitRemarks = data.rewardUnitRemarks;
            if (data.rewardPrice) model.rewardPrice = +data.rewardPrice;
            if (data.manHoursUnit) model.manHoursUnit = data.manHoursUnit;
            if (data.manHours) model.manHours = +data.manHours;
            if (data.opsDetails) model.opsDetails = data.opsDetails;
            if ('isExpensePayment' in data) model.isExpensePayment = data.isExpensePayment;
            if (data.businessMemo) model.businessMemo = data.businessMemo;
            if ('shouldCheckOpsReport' in data) model.shouldCheckOpsReport = data.shouldCheckOpsReport;
            if ('isNoWithholdingTax' in data) model.isNoWithholdingTax = data.isNoWithholdingTax;
            if ('isDirectEmployment' in data) model.isDirectEmployment = data.isDirectEmployment;
            if ('isPhysicalWork' in data) model.isPhysicalWork = data.isPhysicalWork;
            if (data.billingMemo) model.billingMemo = data.billingMemo;
            if ('isBelowSixMonthsWork' in data) model.isBelowSixMonthsWork = data.isBelowSixMonthsWork;
            if (data.cannotRetireUntilDate) model.cannotRetireUntilDate = data.cannotRetireUntilDate;
            if (data.retirementDate) model.retirementDate = data.retirementDate;

            return Contract.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.jobProgressId) model.jobProgressId = +data.jobProgressId;
            if (data.partnerContractIntentionId) model.partnerContractIntentionId = +data.partnerContractIntentionId;
            if (data.contractType) model.contractType = data.contractType;
            if (data.contractOpsType) model.contractOpsType = data.contractOpsType;
            if (data.contractDate) model.contractDate = data.contractDate;
            if (data.opsPeriodStart) model.opsPeriodStart = data.opsPeriodStart;
            if (data.opsPeriodEnd) model.opsPeriodEnd = data.opsPeriodEnd;
            if ('isFortyDayPriorAlert' in data) model.isFortyDayPriorAlert = data.isFortyDayPriorAlert;
            if (data.alertDate) model.alertDate = data.alertDate;
            if (data.rewardUnit) model.rewardUnit = data.rewardUnit;
            if (data.rewardUnitRemarks) model.rewardUnitRemarks = data.rewardUnitRemarks;
            if (data.rewardPrice) model.rewardPrice = +data.rewardPrice;
            if (data.manHoursUnit) model.manHoursUnit = data.manHoursUnit;
            if (data.manHours) model.manHours = +data.manHours;
            if (data.opsDetails) model.opsDetails = data.opsDetails;
            if ('isExpensePayment' in data) model.isExpensePayment = data.isExpensePayment;
            if (data.businessMemo) model.businessMemo = data.businessMemo;
            if ('shouldCheckOpsReport' in data) model.shouldCheckOpsReport = data.shouldCheckOpsReport;
            if ('isNoWithholdingTax' in data) model.isNoWithholdingTax = data.isNoWithholdingTax;
            if ('isDirectEmployment' in data) model.isDirectEmployment = data.isDirectEmployment;
            if ('isPhysicalWork' in data) model.isPhysicalWork = data.isPhysicalWork;
            if (data.billingMemo) model.billingMemo = data.billingMemo;
            if ('isBelowSixMonthsWork' in data) model.isBelowSixMonthsWork = data.isBelowSixMonthsWork;
            if (data.cannotRetireUntilDate) model.cannotRetireUntilDate = data.cannotRetireUntilDate;
            if (data.retirementDate) model.retirementDate = data.retirementDate;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return Contract.destroy({ where, transaction });
        }
    }
    Contract.init(Attributes, {
        sequelize,
        modelName: 'Contract'
    });
    return Contract;
};

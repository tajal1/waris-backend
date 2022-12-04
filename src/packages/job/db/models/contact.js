'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class Contact extends Model {
        static associate(models) {
            Contact.belongsTo(models.JobProgress, { as: 'jobProgress' });
        }
    }
    Contact.init(
        {
            jobProgressId: DataTypes.INTEGER,
            contactType: DataTypes.STRING,
            contactOpsType: DataTypes.STRING,
            contactDate: DataTypes.DATE,
            opsPeriodStart: DataTypes.INTEGER,
            opsPeriodEnd: DataTypes.DATE,
            isFortyDayPriorAlert: DataTypes.INTEGER,
            alertDate: DataTypes.DATE,
            rewordUnit: DataTypes.STRING,
            rewordUnitRemarks: DataTypes.STRING,
            rewardPrice: DataTypes.STRING,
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
            modelName: 'Contact'
        }
    );
    Contact.getContactById = (id, include = null) => {
        return Contact.findByPk(id, { include });
    };
    Contact.getContact = (query) => {
        return Contact.findOne(query);
    };
    Contact.getContacts = (query) => {
        return Contact.findAndCountAll(query);
    };
    Contact.createContact = (data) => {
        const model = {};
        if (data.jobProgressId) model.jobProgressId = +data.jobProgressId;
        if (data.contactType) model.contactType = data.contactType;
        if (data.contactOpsType) model.contactOpsType = data.contactOpsType;
        if (data.contactDate) model.contactDate = data.contactDate;
        if (data.opsPeriodStart) model.opsPeriodStart = +data.opsPeriodStart;
        if (data.opsPeriodEnd) model.opsPeriodEnd = data.opsPeriodEnd;
        if (data.isFortyDayPriorAlert) model.isFortyDayPriorAlert = +data.isFortyDayPriorAlert;
        if (data.alertDate) model.alertDate = data.alertDate;
        if (data.rewordUnit) model.rewordUnit = data.rewordUnit;
        if (data.rewordUnitRemarks) model.rewordUnitRemarks = data.rewordUnitRemarks;
        if (data.rewardPrice) model.rewardPrice = data.rewardPrice;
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

        return Contact.create(model);
    };
    Contact.updateContact = (model, data) => {
        if (data.jobProgressId) model.jobProgressId = +data.jobProgressId;
        if (data.contactType) model.contactType = data.contactType;
        if (data.contactOpsType) model.contactOpsType = data.contactOpsType;
        if (data.contactDate) model.contactDate = data.contactDate;
        if (data.opsPeriodStart) model.opsPeriodStart = +data.opsPeriodStart;
        if (data.opsPeriodEnd) model.opsPeriodEnd = data.opsPeriodEnd;
        if (data.isFortyDayPriorAlert) model.isFortyDayPriorAlert = +data.isFortyDayPriorAlert;
        if (data.alertDate) model.alertDate = data.alertDate;
        if (data.rewordUnit) model.rewordUnit = data.rewordUnit;
        if (data.rewordUnitRemarks) model.rewordUnitRemarks = data.rewordUnitRemarks;
        if (data.rewardPrice) model.rewardPrice = data.rewardPrice;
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
    Contact.deleteContact = (where) => {
        return Contact.destroy({ where });
    };
    return Contact;
};

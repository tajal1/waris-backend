'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class AgencyClient extends Model {
        static associate(models) {
            AgencyClient.belongsTo(models.Agency, { as: 'agency' });
            AgencyClient.belongsTo(models.AgentAccountAgency, { as: 'salesAgentAccountAgency' });
            AgencyClient.hasMany(models.AgencyClientContact, {
                as: 'agencyClientContacts',
                sourceKey: 'id',
                foreignKey: 'agencyClientId'
            });
            AgencyClient.hasMany(models.AgencyClientMemo, {
                as: 'agencyClientMemos',
                sourceKey: 'id',
                foreignKey: 'agencyClientId'
            });
            AgencyClient.hasMany(models.MeetingSchedule, {
                as: 'meetingSchedules',
                sourceKey: 'id',
                foreignKey: 'agencyClientId'
            });
        }
    }
    AgencyClient.init(
        {
            agencyId: DataTypes.INTEGER,
            salesAgentAccountAgencyId: DataTypes.INTEGER,
            name: DataTypes.STRING,
            nameFurigana: DataTypes.STRING,
            clientUId: DataTypes.STRING,
            salesforceId: DataTypes.STRING,
            companyName: DataTypes.STRING,
            companyOverview: DataTypes.STRING,
            companySlogan: DataTypes.STRING,
            zipCode: DataTypes.STRING,
            address: DataTypes.STRING,
            estYear: DataTypes.DATE,
            numberOfEmployees: DataTypes.INTEGER,
            capital: DataTypes.STRING,
            privacy: DataTypes.STRING,
            lastYearSales: DataTypes.INTEGER,
            industryMajor: DataTypes.STRING,
            industryMinor: DataTypes.STRING,
            corporatePhase: DataTypes.STRING,
            phone: DataTypes.STRING,
            monthlyInvoiceDeadline: DataTypes.INTEGER,
            paymentMethod: DataTypes.STRING,
            monthlyPaymentDate: DataTypes.INTEGER,
            paymentRemark: DataTypes.STRING,
            isDisabled: DataTypes.BOOLEAN,
            createdAt: DataTypes.DATE,
            authorAgentAccountAgencyId: DataTypes.INTEGER,
            updatedAt: DataTypes.DATE,
            lastUpdateAgentAccountAgencyId: DataTypes.INTEGER
        },
        {
            sequelize,
            modelName: 'AgencyClient'
        }
    );
    AgencyClient.getAgencyClientById = (id, include = null) => {
        return AgencyClient.findByPk(id, { include });
    };
    AgencyClient.getAgencyClient = (query) => {
        return AgencyClient.findOne(query);
    };
    AgencyClient.getAgencyClients = (query) => {
        return AgencyClient.findAndCountAll(query);
    };
    AgencyClient.createAgencyClient = (data) => {
        const model = {};
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.salesAgentAccountAgencyId) model.salesAgentAccountAgencyId = +data.salesAgentAccountAgencyId;
        if (data.name) model.name = data.name;
        if (data.nameFurigana) model.nameFurigana = data.nameFurigana;
        if (data.clientUId) model.clientUId = data.clientUId;
        if (data.salesforceId) model.salesforceId = data.salesforceId;
        if (data.companyName) model.companyName = data.companyName;
        if (data.companyOverview) model.companyOverview = data.companyOverview;
        if (data.companySlogan) model.companySlogan = data.companySlogan;
        if (data.zipCode) model.zipCode = data.zipCode;
        if (data.address) model.address = data.address;
        if (data.estYear) model.estYear = data.estYear;
        if (data.numberOfEmployees) model.numberOfEmployees = +data.numberOfEmployees;
        if (data.capital) model.capital = data.capital;
        if (data.privacy) model.privacy = data.privacy;
        if (data.lastYearSales) model.lastYearSales = +data.lastYearSales;
        if (data.industryMajor) model.industryMajor = data.industryMajor;
        if (data.industryMinor) model.industryMinor = data.industryMinor;
        if (data.corporatePhase) model.corporatePhase = data.corporatePhase;
        if (data.phone) model.phone = data.phone;
        if (data.monthlyInvoiceDeadline) model.monthlyInvoiceDeadline = +data.monthlyInvoiceDeadline;
        if (data.paymentMethod) model.paymentMethod = data.paymentMethod;
        if (data.monthlyPaymentDate) model.monthlyPaymentDate = +data.monthlyPaymentDate;
        if (data.paymentRemark) model.paymentRemark = data.paymentRemark;
        if (data.isDisabled) model.isDisabled = data.isDisabled;
        if (data.createdAt) model.createdAt = data.createdAt;
        if (data.authorAgentAccountAgencyId) model.authorAgentAccountAgencyId = +data.authorAgentAccountAgencyId;
        if (data.updatedAt) model.updatedAt = data.updatedAt;
        if (data.lastUpdateAgentAccountAgencyId)
            model.lastUpdateAgentAccountAgencyId = +data.lastUpdateAgentAccountAgencyId;

        return AgencyClient.create(model);
    };
    AgencyClient.updateAgencyClient = (model, data) => {
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.salesAgentAccountAgencyId) model.salesAgentAccountAgencyId = +data.salesAgentAccountAgencyId;
        if (data.name) model.name = data.name;
        if (data.nameFurigana) model.nameFurigana = data.nameFurigana;
        if (data.clientUId) model.clientUId = data.clientUId;
        if (data.salesforceId) model.salesforceId = data.salesforceId;
        if (data.companyName) model.companyName = data.companyName;
        if (data.companyOverview) model.companyOverview = data.companyOverview;
        if (data.companySlogan) model.companySlogan = data.companySlogan;
        if (data.zipCode) model.zipCode = data.zipCode;
        if (data.address) model.address = data.address;
        if (data.estYear) model.estYear = data.estYear;
        if (data.numberOfEmployees) model.numberOfEmployees = +data.numberOfEmployees;
        if (data.capital) model.capital = data.capital;
        if (data.privacy) model.privacy = data.privacy;
        if (data.lastYearSales) model.lastYearSales = +data.lastYearSales;
        if (data.industryMajor) model.industryMajor = data.industryMajor;
        if (data.industryMinor) model.industryMinor = data.industryMinor;
        if (data.corporatePhase) model.corporatePhase = data.corporatePhase;
        if (data.phone) model.phone = data.phone;
        if (data.monthlyInvoiceDeadline) model.monthlyInvoiceDeadline = +data.monthlyInvoiceDeadline;
        if (data.paymentMethod) model.paymentMethod = data.paymentMethod;
        if (data.monthlyPaymentDate) model.monthlyPaymentDate = +data.monthlyPaymentDate;
        if (data.paymentRemark) model.paymentRemark = data.paymentRemark;
        if (data.isDisabled) model.isDisabled = data.isDisabled;
        if (data.createdAt) model.createdAt = data.createdAt;
        if (data.authorAgentAccountAgencyId) model.authorAgentAccountAgencyId = +data.authorAgentAccountAgencyId;
        if (data.updatedAt) model.updatedAt = data.updatedAt;
        if (data.lastUpdateAgentAccountAgencyId)
            model.lastUpdateAgentAccountAgencyId = +data.lastUpdateAgentAccountAgencyId;

        return model.save();
    };
    AgencyClient.deleteAgencyClient = (where) => {
        return AgencyClient.destroy({ where });
    };
    return AgencyClient;
};

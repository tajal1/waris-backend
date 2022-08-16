'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class AgencyClient extends Model {
        static associate(models) {
            AgencyClient.belongsTo(models.Agency, {
                as: 'agency',
                referenceKey: 'id',
                foreignKey: 'agencyId',
                onUpdate: 'true',
                onDelete: 'true'
            });
            AgencyClient.hasMany(models.AgencyClientContact, {
                as: 'agencyClientContact',
                referenceKey: 'agencyId',
                foreignKey: 'id',
                onUpdate: 'true',
                onDelete: 'true'
            });
        }
    }
    AgencyClient.init(
        {
            agencyId: DataTypes.STRING,
            name: DataTypes.STRING,
            nameFurigana: DataTypes.STRING,
            lastUpdateAgent: DataTypes.DATE,
            lastUpdateTimestamp: DataTypes.DATE,
            clientUId: DataTypes.STRING,
            salesforceId: DataTypes.STRING,
            companyName: DataTypes.STRING,
            companyOverview: DataTypes.STRING,
            companySlogan: DataTypes.STRING,
            zipCode: DataTypes.STRING,
            address: DataTypes.STRING,
            estYear: DataTypes.DATE,
            numberOfEmployees: DataTypes.STRING,
            capital: DataTypes.STRING,
            privacy: DataTypes.STRING,
            lastYearSales: DataTypes.STRING,
            industryMajor: DataTypes.STRING,
            industryMinor: DataTypes.STRING,
            corporatePhase: DataTypes.STRING,
            phone: DataTypes.STRING,
            monthlyInvoiceDeadline: DataTypes.STRING,
            paymentMethod: DataTypes.STRING,
            monthlyPaymentDate: DataTypes.DATE,
            paymentRemark: DataTypes.STRING,
            isDisabled: DataTypes.BOOLEAN,
            authorAgent: DataTypes.STRING,
            lastUpdateAgentId: DataTypes.STRING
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
        var model = {};
        if (data.agencyId) model.agencyId = data.agencyId;
        if (data.name) model.name = data.name;
        if (data.nameFurigana) model.nameFurigana = data.nameFurigana;
        if (data.lastUpdateAgent) model.lastUpdateAgent = data.lastUpdateAgent;
        if (data.lastUpdateTimestamp) model.lastUpdateTimestamp = data.lastUpdateTimestamp;
        if (data.clientUId) model.clientUId = data.clientUId;
        if (data.salesforceId) model.salesforceId = data.salesforceId;
        if (data.companyName) model.companyName = data.companyName;
        if (data.companyOverview) model.companyOverview = data.companyOverview;
        if (data.companySlogan) model.companySlogan = data.companySlogan;
        if (data.zipCode) model.zipCode = data.zipCode;
        if (data.address) model.address = data.address;
        if (data.estYear) model.estYear = data.estYear;
        if (data.numberOfEmployees) model.numberOfEmployees = data.numberOfEmployees;
        if (data.capital) model.capital = data.capital;
        if (data.privacy) model.privacy = data.privacy;
        if (data.lastYearSales) model.lastYearSales = data.lastYearSales;
        if (data.industryMajor) model.industryMajor = data.industryMajor;
        if (data.industryMinor) model.industryMinor = data.industryMinor;
        if (data.corporatePhase) model.corporatePhase = data.corporatePhase;
        if (data.phone) model.phone = data.phone;
        if (data.monthlyInvoiceDeadline) model.monthlyInvoiceDeadline = data.monthlyInvoiceDeadline;
        if (data.paymentMethod) model.paymentMethod = data.paymentMethod;
        if (data.monthlyPaymentDate) model.monthlyPaymentDate = data.monthlyPaymentDate;
        if (data.paymentRemark) model.paymentRemark = data.paymentRemark;
        if (data.isDisabled) model.isDisabled = data.isDisabled;
        if (data.authorAgent) model.authorAgent = data.authorAgent;
        if (data.lastUpdateAgentId) model.lastUpdateAgentId = data.lastUpdateAgentId;

        return AgencyClient.create(model);
    };
    AgencyClient.updateAgencyClient = (model, data) => {
        if (data.agencyId) model.agencyId = data.agencyId;
        if (data.name) model.name = data.name;
        if (data.nameFurigana) model.nameFurigana = data.nameFurigana;
        if (data.lastUpdateAgent) model.lastUpdateAgent = data.lastUpdateAgent;
        if (data.lastUpdateTimestamp) model.lastUpdateTimestamp = data.lastUpdateTimestamp;
        if (data.clientUId) model.clientUId = data.clientUId;
        if (data.salesforceId) model.salesforceId = data.salesforceId;
        if (data.companyName) model.companyName = data.companyName;
        if (data.companyOverview) model.companyOverview = data.companyOverview;
        if (data.companySlogan) model.companySlogan = data.companySlogan;
        if (data.zipCode) model.zipCode = data.zipCode;
        if (data.address) model.address = data.address;
        if (data.estYear) model.estYear = data.estYear;
        if (data.numberOfEmployees) model.numberOfEmployees = data.numberOfEmployees;
        if (data.capital) model.capital = data.capital;
        if (data.privacy) model.privacy = data.privacy;
        if (data.lastYearSales) model.lastYearSales = data.lastYearSales;
        if (data.industryMajor) model.industryMajor = data.industryMajor;
        if (data.industryMinor) model.industryMinor = data.industryMinor;
        if (data.corporatePhase) model.corporatePhase = data.corporatePhase;
        if (data.phone) model.phone = data.phone;
        if (data.monthlyInvoiceDeadline) model.monthlyInvoiceDeadline = data.monthlyInvoiceDeadline;
        if (data.paymentMethod) model.paymentMethod = data.paymentMethod;
        if (data.monthlyPaymentDate) model.monthlyPaymentDate = data.monthlyPaymentDate;
        if (data.paymentRemark) model.paymentRemark = data.paymentRemark;
        if (data.isDisabled) model.isDisabled = data.isDisabled;
        if (data.authorAgent) model.authorAgent = data.authorAgent;
        if (data.lastUpdateAgentId) model.lastUpdateAgentId = data.lastUpdateAgentId;

        return model.save();
    };
    AgencyClient.deleteAgencyClient = (where) => {
        return AgencyClient.destroy({ where });
    };
    return AgencyClient;
};

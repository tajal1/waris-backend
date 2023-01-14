'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    agencyId: DataTypes.INTEGER,
    salesAgentAccountAgencyId: DataTypes.INTEGER,
    companyName: DataTypes.STRING,
    companyNameFurigana: DataTypes.STRING,
    clientUId: DataTypes.STRING,
    salesforceId: DataTypes.STRING,
    companyURL: DataTypes.STRING,
    clientSourceName: DataTypes.ENUM(
        'OTHERS',
        'SEMINAR_EVENTS',
        'REFERRAL',
        'WARIS',
        'MEDIA',
        'INTERNET',
        'AD',
        'CALL'
    ),
    clientSourceComment: DataTypes.TEXT,
    isIntroducedByPartnerAgency: DataTypes.BOOLEAN,
    introducingPartnerAgency: DataTypes.STRING,
    companyOverview: DataTypes.STRING,
    companySlogan: DataTypes.STRING,
    zipCode: DataTypes.STRING,
    address: DataTypes.STRING,
    estYear: DataTypes.DATE,
    numberOfEmployees: DataTypes.INTEGER,
    capital: DataTypes.STRING,
    stockMarket: DataTypes.ENUM('NON_LISTING', 'PRIME', 'STANDARD', 'GROWTH', 'OTHERS'),
    lastYearSales: DataTypes.INTEGER,
    industryMajor: DataTypes.STRING,
    industryMinor: DataTypes.STRING,
    phone: DataTypes.STRING,
    contactPreferenceNote: DataTypes.TEXT,
    monthEndDay: DataTypes.INTEGER,
    monthlyInvoiceDeadline: DataTypes.INTEGER,
    paymentMethod: DataTypes.STRING,
    monthlyPaymentDate: DataTypes.STRING,
    paymentRemark: DataTypes.STRING,
    isDisabled: DataTypes.BOOLEAN,
    createdAt: DataTypes.DATE,
    authorAgentAccountAgencyId: DataTypes.INTEGER,
    updatedAt: DataTypes.DATE,
    lastUpdateAgentAccountAgencyId: DataTypes.INTEGER
};

module.exports = (sequelize: any, DataTypes: any) => {
    class AgencyClient extends Model {
        static associate(models: any) {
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
            AgencyClient.belongsTo(models.Agency, {
                as: 'agency'
            });
            AgencyClient.belongsTo(models.AgentAccountAgency, {
                as: 'salesAgentAccountAgency'
            });
            AgencyClient.belongsTo(models.AgentAccountAgency, {
                as: 'authorAgentAccountAgency'
            });
            AgencyClient.belongsTo(models.AgentAccountAgency, {
                as: 'lastUpdateAgentAccountAgency'
            });
        }

        public static getModelById(id: number, include?: any) {
            return AgencyClient.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return AgencyClient.findOne(query);
        }

        public static getModelCollection(query: any) {
            return AgencyClient.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.salesAgentAccountAgencyId) model.salesAgentAccountAgencyId = +data.salesAgentAccountAgencyId;
            if (data.companyName) model.companyName = data.companyName;
            if (data.companyNameFurigana) model.companyNameFurigana = data.companyNameFurigana;
            if (data.clientUId) model.clientUId = data.clientUId;
            if (data.salesforceId) model.salesforceId = data.salesforceId;
            if (data.companyURL) model.companyURL = data.companyURL;
            if (data.clientSourceName) model.clientSourceName = data.clientSourceName;
            if (data.clientSourceComment) model.clientSourceComment = data.clientSourceComment;
            if ('isIntroducedByPartnerAgency' in data)
                model.isIntroducedByPartnerAgency = data.isIntroducedByPartnerAgency;
            if (data.introducingPartnerAgency) model.introducingPartnerAgency = data.introducingPartnerAgency;
            if (data.companyOverview) model.companyOverview = data.companyOverview;
            if (data.companySlogan) model.companySlogan = data.companySlogan;
            if (data.zipCode) model.zipCode = data.zipCode;
            if (data.address) model.address = data.address;
            if (data.estYear) model.estYear = data.estYear;
            if (data.numberOfEmployees) model.numberOfEmployees = +data.numberOfEmployees;
            if (data.capital) model.capital = data.capital;
            if (data.stockMarket) model.stockMarket = data.stockMarket;
            if (data.lastYearSales) model.lastYearSales = +data.lastYearSales;
            if (data.industryMajor) model.industryMajor = data.industryMajor;
            if (data.industryMinor) model.industryMinor = data.industryMinor;
            if (data.phone) model.phone = data.phone;
            if (data.contactPreferenceNote) model.contactPreferenceNote = data.contactPreferenceNote;
            if (data.monthEndDay) model.monthEndDay = +data.monthEndDay;
            if (data.monthlyInvoiceDeadline) model.monthlyInvoiceDeadline = +data.monthlyInvoiceDeadline;
            if (data.paymentMethod) model.paymentMethod = data.paymentMethod;
            if (data.monthlyPaymentDate) model.monthlyPaymentDate = data.monthlyPaymentDate;
            if (data.paymentRemark) model.paymentRemark = data.paymentRemark;
            if ('isDisabled' in data) model.isDisabled = data.isDisabled;
            if (data.createdAt) model.createdAt = data.createdAt;
            if (data.authorAgentAccountAgencyId) model.authorAgentAccountAgencyId = +data.authorAgentAccountAgencyId;
            if (data.updatedAt) model.updatedAt = data.updatedAt;
            if (data.lastUpdateAgentAccountAgencyId)
                model.lastUpdateAgentAccountAgencyId = +data.lastUpdateAgentAccountAgencyId;

            return AgencyClient.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.salesAgentAccountAgencyId) model.salesAgentAccountAgencyId = +data.salesAgentAccountAgencyId;
            if (data.companyName) model.companyName = data.companyName;
            if (data.companyNameFurigana) model.companyNameFurigana = data.companyNameFurigana;
            if (data.clientUId) model.clientUId = data.clientUId;
            if (data.salesforceId) model.salesforceId = data.salesforceId;
            if (data.companyURL) model.companyURL = data.companyURL;
            if (data.clientSourceName) model.clientSourceName = data.clientSourceName;
            if (data.clientSourceComment) model.clientSourceComment = data.clientSourceComment;
            if ('isIntroducedByPartnerAgency' in data)
                model.isIntroducedByPartnerAgency = data.isIntroducedByPartnerAgency;
            if (data.introducingPartnerAgency) model.introducingPartnerAgency = data.introducingPartnerAgency;
            if (data.companyOverview) model.companyOverview = data.companyOverview;
            if (data.companySlogan) model.companySlogan = data.companySlogan;
            if (data.zipCode) model.zipCode = data.zipCode;
            if (data.address) model.address = data.address;
            if (data.estYear) model.estYear = data.estYear;
            if (data.numberOfEmployees) model.numberOfEmployees = +data.numberOfEmployees;
            if (data.capital) model.capital = data.capital;
            if (data.stockMarket) model.stockMarket = data.stockMarket;
            if (data.lastYearSales) model.lastYearSales = +data.lastYearSales;
            if (data.industryMajor) model.industryMajor = data.industryMajor;
            if (data.industryMinor) model.industryMinor = data.industryMinor;
            if (data.phone) model.phone = data.phone;
            if (data.contactPreferenceNote) model.contactPreferenceNote = data.contactPreferenceNote;
            if (data.monthEndDay) model.monthEndDay = +data.monthEndDay;
            if (data.monthlyInvoiceDeadline) model.monthlyInvoiceDeadline = +data.monthlyInvoiceDeadline;
            if (data.paymentMethod) model.paymentMethod = data.paymentMethod;
            if (data.monthlyPaymentDate) model.monthlyPaymentDate = data.monthlyPaymentDate;
            if (data.paymentRemark) model.paymentRemark = data.paymentRemark;
            if ('isDisabled' in data) model.isDisabled = data.isDisabled;
            if (data.createdAt) model.createdAt = data.createdAt;
            if (data.authorAgentAccountAgencyId) model.authorAgentAccountAgencyId = +data.authorAgentAccountAgencyId;
            if (data.updatedAt) model.updatedAt = data.updatedAt;
            if (data.lastUpdateAgentAccountAgencyId)
                model.lastUpdateAgentAccountAgencyId = +data.lastUpdateAgentAccountAgencyId;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return AgencyClient.destroy({ where, transaction });
        }
    }
    AgencyClient.init(Attributes, {
        sequelize,
        modelName: 'AgencyClient'
    });
    return AgencyClient;
};

'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class PartnerAccountExperience extends Model {
        static associate(models) {}
    }
    PartnerAccountExperience.init(
        {
            partnerAccountId: DataTypes.INTEGER,
            company: DataTypes.STRING,
            startDate: DataTypes.DATE,
            endDate: DataTypes.DATE,
            isStillWorking: DataTypes.BOOLEAN,
            jobTitle: DataTypes.STRING,
            contractType: DataTypes.STRING,
            agency: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'PartnerAccountExperience'
        }
    );
    PartnerAccountExperience.getPartnerAccountExperienceById = (id, include = null) => {
        return PartnerAccountExperience.findByPk(id, { include });
    };
    PartnerAccountExperience.getPartnerAccountExperience = (query) => {
        return PartnerAccountExperience.findOne(query);
    };
    PartnerAccountExperience.getPartnerAccountExperiences = (query) => {
        return PartnerAccountExperience.findAndCountAll(query);
    };
    PartnerAccountExperience.createPartnerAccountExperience = (data) => {
        const model = {};
        if (data.partnerAccountId) model.partnerAccountId = +data.partnerAccountId;
        if (data.company) model.company = data.company;
        if (data.startDate) model.startDate = data.startDate;
        if (data.endDate) model.endDate = data.endDate;
        if (data.isStillWorking) model.isStillWorking = data.isStillWorking;
        if (data.jobTitle) model.jobTitle = data.jobTitle;
        if (data.contractType) model.contractType = data.contractType;
        if (data.agency) model.agency = data.agency;

        return PartnerAccountExperience.create(model);
    };
    PartnerAccountExperience.updatePartnerAccountExperience = (model, data) => {
        if (data.partnerAccountId) model.partnerAccountId = +data.partnerAccountId;
        if (data.company) model.company = data.company;
        if (data.startDate) model.startDate = data.startDate;
        if (data.endDate) model.endDate = data.endDate;
        if (data.isStillWorking) model.isStillWorking = data.isStillWorking;
        if (data.jobTitle) model.jobTitle = data.jobTitle;
        if (data.contractType) model.contractType = data.contractType;
        if (data.agency) model.agency = data.agency;

        return model.save();
    };
    PartnerAccountExperience.deletePartnerAccountExperience = (where) => {
        return PartnerAccountExperience.destroy({ where });
    };
    return PartnerAccountExperience;
};

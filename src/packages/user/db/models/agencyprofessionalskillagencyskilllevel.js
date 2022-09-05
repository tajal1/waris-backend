'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class AgencyProfessionalSkillAgencySkillLevel extends Model {
        static associate(models) {
            AgencyProfessionalSkillAgencySkillLevel.belongsTo(models.AgencyProfessionalSkill, {
                as: 'agencyProfessionalSkill'
            });
            AgencyProfessionalSkillAgencySkillLevel.belongsTo(models.AgencySkillLevel, {
                as: 'agencySkillLevel'
            });
        }
    }
    AgencyProfessionalSkillAgencySkillLevel.init(
        {
            agencyProfessionalSkillId: DataTypes.INTEGER,
            agencySkillLevelId: DataTypes.INTEGER
        },
        {
            sequelize,
            modelName: 'AgencyProfessionalSkillAgencySkillLevel'
        }
    );
    AgencyProfessionalSkillAgencySkillLevel.getAgencyProfessionalSkillAgencySkillLevelById = (id, include = null) => {
        return AgencyProfessionalSkillAgencySkillLevel.findByPk(id, { include });
    };
    AgencyProfessionalSkillAgencySkillLevel.getAgencyProfessionalSkillAgencySkillLevel = (query) => {
        return AgencyProfessionalSkillAgencySkillLevel.findOne(query);
    };
    AgencyProfessionalSkillAgencySkillLevel.getAgencyProfessionalSkillAgencySkillLevels = (query) => {
        return AgencyProfessionalSkillAgencySkillLevel.findAndCountAll(query);
    };
    AgencyProfessionalSkillAgencySkillLevel.createAgencyProfessionalSkillAgencySkillLevel = (data) => {
        const model = {};
        if (data.agencyProfessionalSkillId) model.agencyProfessionalSkillId = +data.agencyProfessionalSkillId;
        if (data.agencySkillLevelId) model.agencySkillLevelId = +data.agencySkillLevelId;

        return AgencyProfessionalSkillAgencySkillLevel.create(model);
    };
    AgencyProfessionalSkillAgencySkillLevel.updateAgencyProfessionalSkillAgencySkillLevel = (model, data) => {
        if (data.agencyProfessionalSkillId) model.agencyProfessionalSkillId = +data.agencyProfessionalSkillId;
        if (data.agencySkillLevelId) model.agencySkillLevelId = +data.agencySkillLevelId;

        return model.save();
    };
    AgencyProfessionalSkillAgencySkillLevel.deleteAgencyProfessionalSkillAgencySkillLevel = (where) => {
        return AgencyProfessionalSkillAgencySkillLevel.destroy({ where });
    };
    return AgencyProfessionalSkillAgencySkillLevel;
};

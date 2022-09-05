'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class AgencySkillLevel extends Model {
        static associate(models) {
            AgencySkillLevel.hasMany(models.AgencyProfessionalSkillAgencySkillLevel, {
                as: 'agencyProfessionalSkillAgencySkillLevels',
                sourceKey: 'id',
                foreignKey: 'agencySkillLevelId'
            });
            AgencySkillLevel.hasMany(models.PartnerAccountProfileProfessionalSkill, {
                as: 'partnerAccountProfileProfessionalSkills',
                sourceKey: 'id',
                foreignKey: 'agencySkillLevelId'
            });
            AgencySkillLevel.belongsTo(models.Agency, { as: 'agency' });
        }
    }
    AgencySkillLevel.init(
        {
            agencyId: DataTypes.INTEGER,
            name: DataTypes.STRING,
            tag: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'AgencySkillLevel'
        }
    );
    AgencySkillLevel.getAgencySkillLevelById = (id, include = null) => {
        return AgencySkillLevel.findByPk(id, { include });
    };
    AgencySkillLevel.getAgencySkillLevel = (query) => {
        return AgencySkillLevel.findOne(query);
    };
    AgencySkillLevel.getAgencySkillLevels = (query) => {
        return AgencySkillLevel.findAndCountAll(query);
    };
    AgencySkillLevel.createAgencySkillLevel = (data) => {
        const model = {};
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.name) model.name = data.name;
        if (data.tag) model.tag = data.tag;

        return AgencySkillLevel.create(model);
    };
    AgencySkillLevel.updateAgencySkillLevel = (model, data) => {
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.name) model.name = data.name;
        if (data.tag) model.tag = data.tag;

        return model.save();
    };
    AgencySkillLevel.deleteAgencySkillLevel = (where) => {
        return AgencySkillLevel.destroy({ where });
    };
    return AgencySkillLevel;
};

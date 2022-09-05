'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class AgencyProfessionalSkill extends Model {
        static associate(models) {
            AgencyProfessionalSkill.hasMany(models.PartnerAccountProfileProfessionalSkill, {
                as: 'partnerAccountProfileProfessionalSkills',
                sourceKey: 'id',
                foreignKey: 'agencyProfessionalSkillId'
            });
            AgencyProfessionalSkill.hasMany(models.AgencyProfessionalSkillAgencySkillLevel, {
                as: 'agencyProfessionalSkillAgencySkillLevels',
                sourceKey: 'id',
                foreignKey: 'agencyProfessionalSkillId'
            });
            AgencyProfessionalSkill.belongsTo(models.Agency, {
                as: 'agency'
            });
            AgencyProfessionalSkill.hasMany(models.AgencyProfessionalSkill, {
                as: 'agencyProfessionalSkills',
                sourceKey: 'id',
                foreignKey: 'agencyProfessionalSkillId'
            });
            AgencyProfessionalSkill.belongsTo(models.AgencyProfessionalSkill, {
                as: 'agencyProfessionalSkill'
            });
        }
    }
    AgencyProfessionalSkill.init(
        {
            agencyId: DataTypes.INTEGER,
            agencyProfessionalSkillId: DataTypes.INTEGER,
            name: DataTypes.STRING,
            tag: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'AgencyProfessionalSkill'
        }
    );
    AgencyProfessionalSkill.getAgencyProfessionalSkillById = (id, include = null) => {
        return AgencyProfessionalSkill.findByPk(id, { include });
    };
    AgencyProfessionalSkill.getAgencyProfessionalSkill = (query) => {
        return AgencyProfessionalSkill.findOne(query);
    };
    AgencyProfessionalSkill.getAgencyProfessionalSkills = (query) => {
        return AgencyProfessionalSkill.findAndCountAll(query);
    };
    AgencyProfessionalSkill.createAgencyProfessionalSkill = (data) => {
        const model = {};
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.agencyProfessionalSkillId) model.agencyProfessionalSkillId = +data.agencyProfessionalSkillId;
        if (data.name) model.name = data.name;
        if (data.tag) model.tag = data.tag;

        return AgencyProfessionalSkill.create(model);
    };
    AgencyProfessionalSkill.updateAgencyProfessionalSkill = (model, data) => {
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.agencyProfessionalSkillId) model.agencyProfessionalSkillId = +data.agencyProfessionalSkillId;
        if (data.name) model.name = data.name;
        if (data.tag) model.tag = data.tag;

        return model.save();
    };
    AgencyProfessionalSkill.deleteAgencyProfessionalSkill = (where) => {
        return AgencyProfessionalSkill.destroy({ where });
    };
    return AgencyProfessionalSkill;
};

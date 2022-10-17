'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class Agency extends Model {
        static associate(models) {
            Agency.hasMany(models.AgentAccountAgency, {
                as: 'agentAccountAgencies',
                sourceKey: 'id',
                foreignKey: 'agencyId'
            });
            Agency.hasMany(models.AgencyClient, { as: 'agencyClients', sourceKey: 'id', foreignKey: 'agencyId' });
            Agency.hasMany(models.PartnerAccountResumeAgency, {
                as: 'partnerAccountResumeAgencies',
                sourceKey: 'id',
                foreignKey: 'agencyId'
            });
            Agency.hasMany(models.PartnerAccountAgency, {
                as: 'partnerAccountAgencies',
                sourceKey: 'id',
                foreignKey: 'agencyId'
            });
            Agency.hasMany(models.PartnerAccountAgencyDetailedProfile, {
                as: 'partnerAccountAgencyDetailedProfiles',
                sourceKey: 'id',
                foreignKey: 'agencyId'
            });
            Agency.hasMany(models.PartnerAccountProfileAgency, {
                as: 'partnerAccountProfileAgencies',
                sourceKey: 'id',
                foreignKey: 'agencyId'
            });
            Agency.hasMany(models.AgencyRolePermission, {
                as: 'agencyRolePermissions',
                sourceKey: 'id',
                foreignKey: 'agencyId'
            });
            Agency.hasMany(models.AgencyProfessionalSkill, {
                as: 'agencyProfessionalSkills',
                sourceKey: 'id',
                foreignKey: 'agencyId'
            });
            Agency.hasMany(models.AgencySkillLevel, {
                as: 'agencySkillLevels',
                sourceKey: 'id',
                foreignKey: 'agencyId'
            });
            Agency.hasMany(models.AgencyCompanySetting, {
                as: 'agencyCompanySettings',
                sourceKey: 'id',
                foreignKey: 'agencyId'
            });
        }
    }
    Agency.init(
        {
            domain: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'Agency'
        }
    );
    Agency.getAgencyById = (id, include = null) => {
        return Agency.findByPk(id, { include });
    };
    Agency.getAgency = (query) => {
        return Agency.findOne(query);
    };
    Agency.getAgencies = (query) => {
        return Agency.findAndCountAll(query);
    };
    Agency.createAgency = (data) => {
        const model = {};
        if (data.domain) model.domain = data.domain;

        return Agency.create(model);
    };
    Agency.updateAgency = (model, data) => {
        if (data.domain) model.domain = data.domain;

        return model.save();
    };
    Agency.deleteAgency = (where) => {
        return Agency.destroy({ where });
    };
    return Agency;
};

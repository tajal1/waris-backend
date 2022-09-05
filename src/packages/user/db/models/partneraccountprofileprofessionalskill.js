'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class PartnerAccountProfileProfessionalSkill extends Model {
        static associate(models) {
            PartnerAccountProfileProfessionalSkill.belongsTo(models.PartnerAccountProfile, {
                as: 'partnerAccountProfile'
            });
            PartnerAccountProfileProfessionalSkill.belongsTo(models.AgencyProfessionalSkill, {
                as: 'agencyProfessionalSkill'
            });
            PartnerAccountProfileProfessionalSkill.belongsTo(models.AgencySkillLevel, {
                as: 'agencySkillLevel'
            });
        }
    }
    PartnerAccountProfileProfessionalSkill.init(
        {
            partnerAccountProfileId: DataTypes.INTEGER,
            agencyProfessionalSkillId: DataTypes.INTEGER,
            agencySkillLevelId: DataTypes.INTEGER
        },
        {
            sequelize,
            modelName: 'PartnerAccountProfileProfessionalSkill'
        }
    );
    PartnerAccountProfileProfessionalSkill.getPartnerAccountProfileProfessionalSkillById = (id, include = null) => {
        return PartnerAccountProfileProfessionalSkill.findByPk(id, { include });
    };
    PartnerAccountProfileProfessionalSkill.getPartnerAccountProfileProfessionalSkill = (query) => {
        return PartnerAccountProfileProfessionalSkill.findOne(query);
    };
    PartnerAccountProfileProfessionalSkill.getPartnerAccountProfileProfessionalSkills = (query) => {
        return PartnerAccountProfileProfessionalSkill.findAndCountAll(query);
    };
    PartnerAccountProfileProfessionalSkill.createPartnerAccountProfileProfessionalSkill = (data) => {
        const model = {};
        if (data.partnerAccountProfileId) model.partnerAccountProfileId = +data.partnerAccountProfileId;
        if (data.agencyProfessionalSkillId) model.agencyProfessionalSkillId = +data.agencyProfessionalSkillId;
        if (data.agencySkillLevelId) model.agencySkillLevelId = +data.agencySkillLevelId;

        return PartnerAccountProfileProfessionalSkill.create(model);
    };
    PartnerAccountProfileProfessionalSkill.updatePartnerAccountProfileProfessionalSkill = (model, data) => {
        if (data.partnerAccountProfileId) model.partnerAccountProfileId = +data.partnerAccountProfileId;
        if (data.agencyProfessionalSkillId) model.agencyProfessionalSkillId = +data.agencyProfessionalSkillId;
        if (data.agencySkillLevelId) model.agencySkillLevelId = +data.agencySkillLevelId;

        return model.save();
    };
    PartnerAccountProfileProfessionalSkill.deletePartnerAccountProfileProfessionalSkill = (where) => {
        return PartnerAccountProfileProfessionalSkill.destroy({ where });
    };
    return PartnerAccountProfileProfessionalSkill;
};

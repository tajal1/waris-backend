'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class JobRequiredProfessionalSkill extends Model {
        static associate(models) {
            JobRequiredProfessionalSkill.belongsTo(models.Job, { as: 'job', sourceKey: 'id' });
        }
    }
    JobRequiredProfessionalSkill.init(
        {
            jobId: DataTypes.INTEGER,
            professionalSkillId: DataTypes.INTEGER,
            professionalSkillLevelId: DataTypes.INTEGER
        },
        {
            sequelize,
            modelName: 'JobRequiredProfessionalSkill'
        }
    );
    JobRequiredProfessionalSkill.getJobRequiredProfessionalSkillById = (id, include = null) => {
        return JobRequiredProfessionalSkill.findByPk(id, { include });
    };
    JobRequiredProfessionalSkill.getJobRequiredProfessionalSkill = (query) => {
        return JobRequiredProfessionalSkill.findOne(query);
    };
    JobRequiredProfessionalSkill.getJobRequiredProfessionalSkills = (query) => {
        return JobRequiredProfessionalSkill.findAndCountAll(query);
    };
    JobRequiredProfessionalSkill.createJobRequiredProfessionalSkill = (data) => {
        const model = {};
        if (data.jobId) model.jobId = +data.jobId;
        if (data.professionalSkillId) model.professionalSkillId = +data.professionalSkillId;
        if (data.professionalSkillLevelId) model.professionalSkillLevelId = +data.professionalSkillLevelId;

        return JobRequiredProfessionalSkill.create(model);
    };
    JobRequiredProfessionalSkill.updateJobRequiredProfessionalSkill = (model, data) => {
        if (data.jobId) model.jobId = +data.jobId;
        if (data.professionalSkillId) model.professionalSkillId = +data.professionalSkillId;
        if (data.professionalSkillLevelId) model.professionalSkillLevelId = +data.professionalSkillLevelId;

        return model.save();
    };
    JobRequiredProfessionalSkill.deleteJobRequiredProfessionalSkill = (where) => {
        return JobRequiredProfessionalSkill.destroy({ where });
    };
    return JobRequiredProfessionalSkill;
};

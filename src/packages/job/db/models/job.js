'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class Job extends Model {
        static associate(models) {
            Job.hasMany(models.JobRequiredProfessionalSkill, {
                as: 'jobRequiredProfessionalSkills',
                sourceKey: 'id'
            });
            Job.hasMany(models.JobProgress, { as: 'jobProgresses', sourceKey: 'id' });
            Job.hasOne(models.JobContractType, { as: 'jobContractType', sourceKey: 'id', foreignKey: 'jobId' });
            Job.hasOne(models.JobWorkStyle, { as: 'jobWorkStyles', sourceKey: 'id', foreignKey: 'jobId' });
            Job.hasOne(models.JobProfessionType, { as: 'jobProfessionType', sourceKey: 'id', foreignKey: 'jobId' });
        }
    }
    Job.init(
        {
            agencyClientId: DataTypes.INTEGER,
            agencyId: DataTypes.INTEGER,
            noSqlId: DataTypes.STRING,
            authorAgentAccountAgencyId: DataTypes.INTEGER,
            updatedAt: DataTypes.DATE,
            lastUpdateAgentAccountAgencyId: DataTypes.STRING,
            jobUID: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'Job'
        }
    );
    Job.getJobById = (id, include = null) => {
        return Job.findByPk(id, { include });
    };
    Job.getJob = (query) => {
        return Job.findOne(query);
    };
    Job.getJobs = (query) => {
        return Job.findAndCountAll(query);
    };
    Job.createJob = (data) => {
        const model = {};
        if (data.agencyClientId) model.agencyClientId = +data.agencyClientId;
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.noSqlId) model.noSqlId = data.noSqlId;
        if (data.authorAgentAccountAgencyId) model.authorAgentAccountAgencyId = +data.authorAgentAccountAgencyId;
        if (data.updatedAt) model.updatedAt = data.updatedAt;
        if (data.lastUpdateAgentAccountAgencyId)
            model.lastUpdateAgentAccountAgencyId = data.lastUpdateAgentAccountAgencyId;
        if (data.jobUID) model.jobUID = data.jobUID;

        return Job.create(model);
    };
    Job.updateJob = (model, data) => {
        if (data.agencyClientId) model.agencyClientId = +data.agencyClientId;
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.noSqlId) model.noSqlId = data.noSqlId;
        if (data.authorAgentAccountAgencyId) model.authorAgentAccountAgencyId = +data.authorAgentAccountAgencyId;
        if (data.updatedAt) model.updatedAt = data.updatedAt;
        if (data.lastUpdateAgentAccountAgencyId)
            model.lastUpdateAgentAccountAgencyId = data.lastUpdateAgentAccountAgencyId;
        if (data.jobUID) model.jobUID = data.jobUID;

        return model.save();
    };
    Job.deleteJob = (where) => {
        return Job.destroy({ where });
    };
    return Job;
};

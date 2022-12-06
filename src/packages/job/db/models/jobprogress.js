'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class JobProgress extends Model {
        static associate(models) {
            JobProgress.hasMany(models.JobProgressFlow, {
                as: 'jobProgressFlows',
                sourceKey: 'id',
                foreignKey: 'jobProgressId'
            });
            JobProgress.hasMany(models.Contract, { as: 'contracts', sourceKey: 'id', foreignKey: 'jobProgressId' });
            JobProgress.hasMany(models.JobProgressEvalution, {
                as: 'jobProgressEvalutions',
                sourceKey: 'id',
                foreignKey: 'jobProgressId'
            });
        }
    }
    JobProgress.init(
        {
            jobId: DataTypes.INTEGER,
            quotationId: DataTypes.INTEGER,
            agencyId: DataTypes.INTEGER,
            agencyClientId: DataTypes.INTEGER,
            partnerAccountAgencyId: DataTypes.INTEGER,
            latestJobProgressFlowId: DataTypes.INTEGER
        },
        {
            sequelize,
            modelName: 'JobProgress'
        }
    );
    JobProgress.getJobProgressById = (id, include = null) => {
        return JobProgress.findByPk(id, { include });
    };
    JobProgress.getJobProgress = (query) => {
        return JobProgress.findOne(query);
    };
    JobProgress.getJobProgresses = (query) => {
        return JobProgress.findAndCountAll(query);
    };
    JobProgress.createJobProgress = (data) => {
        const model = {};
        if (data.jobId) model.jobId = +data.jobId;
        if (data.quotationId) model.quotationId = +data.quotationId;
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.agencyClientId) model.agencyClientId = +data.agencyClientId;
        if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
        if (data.latestJobProgressFlowId) model.latestJobProgressFlowId = +data.latestJobProgressFlowId;

        return JobProgress.create(model);
    };
    JobProgress.updateJobProgress = (model, data) => {
        if (data.jobId) model.jobId = +data.jobId;
        if (data.quotationId) model.quotationId = +data.quotationId;
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.agencyClientId) model.agencyClientId = +data.agencyClientId;
        if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
        if (data.latestJobProgressFlowId) model.latestJobProgressFlowId = +data.latestJobProgressFlowId;

        return model.save();
    };
    JobProgress.deleteJobProgress = (where) => {
        return JobProgress.destroy({ where });
    };
    return JobProgress;
};

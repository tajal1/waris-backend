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
            partnerAccountAgencyId: DataTypes.INTEGER,
            latestJobProgressFlowId: DataTypes.INTEGER,
            count: DataTypes.INTEGER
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
        if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
        if (data.latestJobProgressFlowId) model.latestJobProgressFlowId = +data.latestJobProgressFlowId;
        if (data.count) model.count = +data.count;

        return JobProgress.create(model);
    };
    JobProgress.updateJobProgress = (model, data) => {
        if (data.jobId) model.jobId = +data.jobId;
        if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
        if (data.latestJobProgressFlowId) model.latestJobProgressFlowId = +data.latestJobProgressFlowId;
        if (data.count) model.count = +data.count;

        return model.save();
    };
    JobProgress.deleteJobProgress = (where) => {
        return JobProgress.destroy({ where });
    };
    return JobProgress;
};

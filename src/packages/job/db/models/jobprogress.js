'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class JobProgress extends Model {
        static associate(models) {
            JobProgress.belongsTo(models.Job, { as: 'job' });
            JobProgress.hasMany(models.JobProgressFlow, { as: 'jobProgressFlows', sourceKey: 'id' });
        }
    }
    JobProgress.init(
        {
            jobId: DataTypes.INTEGER,
            partnerAccountAgencyId: DataTypes.INTEGER,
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
        if (data.count) model.count = +data.count;

        return JobProgress.create(model);
    };
    JobProgress.updateJobProgress = (model, data) => {
        if (data.jobId) model.jobId = +data.jobId;
        if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
        if (data.count) model.count = +data.count;

        return model.save();
    };
    JobProgress.deleteJobProgress = (where) => {
        return JobProgress.destroy({ where });
    };
    return JobProgress;
};

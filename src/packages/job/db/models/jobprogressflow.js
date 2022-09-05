'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class JobProgressFlow extends Model {
        static associate(models) {
            JobProgressFlow.belongsTo(models.JobProgress, { as: 'jobProgress' });
            JobProgressFlow.belongsTo(models.AgencyJobActionSetting, {
                as: 'agencyJobActionSetting'
            });
        }
    }
    JobProgressFlow.init(
        {
            jobProgressId: DataTypes.INTEGER,
            jobActionSettingId: DataTypes.INTEGER,
            previousJobProgressFlowId: DataTypes.INTEGER,
            action: DataTypes.STRING,
            comments: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'JobProgressFlow'
        }
    );
    JobProgressFlow.getJobProgressFlowById = (id, include = null) => {
        return JobProgressFlow.findByPk(id, { include });
    };
    JobProgressFlow.getJobProgressFlow = (query) => {
        return JobProgressFlow.findOne(query);
    };
    JobProgressFlow.getJobProgressFlows = (query) => {
        return JobProgressFlow.findAndCountAll(query);
    };
    JobProgressFlow.createJobProgressFlow = (data) => {
        const model = {};
        if (data.jobProgressId) model.jobProgressId = +data.jobProgressId;
        if (data.jobActionSettingId) model.jobActionSettingId = +data.jobActionSettingId;
        if (data.previousJobProgressFlowId) model.previousJobProgressFlowId = +data.previousJobProgressFlowId;
        if (data.action) model.action = data.action;
        if (data.comments) model.comments = data.comments;

        return JobProgressFlow.create(model);
    };
    JobProgressFlow.updateJobProgressFlow = (model, data) => {
        if (data.jobProgressId) model.jobProgressId = +data.jobProgressId;
        if (data.jobActionSettingId) model.jobActionSettingId = +data.jobActionSettingId;
        if (data.previousJobProgressFlowId) model.previousJobProgressFlowId = +data.previousJobProgressFlowId;
        if (data.action) model.action = data.action;
        if (data.comments) model.comments = data.comments;

        return model.save();
    };
    JobProgressFlow.deleteJobProgressFlow = (where) => {
        return JobProgressFlow.destroy({ where });
    };
    return JobProgressFlow;
};

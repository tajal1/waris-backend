'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class JobProgressFlow extends Model {
        static associate(models) {
            JobProgressFlow.belongsTo(models.JobProgress, { as: 'jobProgress' });
            JobProgressFlow.belongsTo(models.AgencyJobActionSetting, { as: 'agencyJobActionSetting' });
            JobProgressFlow.hasOne(models.JobProgressFlow, {
                as: 'childJobProgressFlow',
                sourceKey: 'id',
                foreignKey: 'previousJobProgressFlowId'
            });
            JobProgressFlow.belongsTo(models.JobProgressFlow, {
                as: 'parentJobProgressFlow',
                foreignKey: 'previousJobProgressFlowId'
            });
        }
    }
    JobProgressFlow.init(
        {
            jobProgressId: DataTypes.INTEGER,
            agencyJobActionSettingId: DataTypes.INTEGER,
            previousJobProgressFlowId: DataTypes.INTEGER,
            action: DataTypes.STRING,
            choices: DataTypes.STRING,
            comment: DataTypes.STRING,
            authorAccountAgencyId: DataTypes.INTEGER,
            lastUpdateAgentAccountAgencyId: DataTypes.INTEGER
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
        if (data.agencyJobActionSettingId) model.agencyJobActionSettingId = +data.agencyJobActionSettingId;
        if (data.previousJobProgressFlowId) model.previousJobProgressFlowId = +data.previousJobProgressFlowId;
        if (data.action) model.action = data.action;
        if (data.choices) model.choices = data.choices;
        if (data.comment) model.comment = data.comment;
        if (data.authorAccountAgencyId) model.authorAccountAgencyId = +data.authorAccountAgencyId;
        if (data.lastUpdateAgentAccountAgencyId)
            model.lastUpdateAgentAccountAgencyId = +data.lastUpdateAgentAccountAgencyId;

        return JobProgressFlow.create(model);
    };
    JobProgressFlow.updateJobProgressFlow = (model, data) => {
        if (data.jobProgressId) model.jobProgressId = +data.jobProgressId;
        if (data.agencyJobActionSettingId) model.agencyJobActionSettingId = +data.agencyJobActionSettingId;
        if (data.previousJobProgressFlowId) model.previousJobProgressFlowId = +data.previousJobProgressFlowId;
        if (data.action) model.action = data.action;
        if (data.choices) model.choices = data.choices;
        if (data.comment) model.comment = data.comment;
        if (data.authorAccountAgencyId) model.authorAccountAgencyId = +data.authorAccountAgencyId;
        if (data.lastUpdateAgentAccountAgencyId)
            model.lastUpdateAgentAccountAgencyId = +data.lastUpdateAgentAccountAgencyId;

        return model.save();
    };
    JobProgressFlow.deleteJobProgressFlow = (where) => {
        return JobProgressFlow.destroy({ where });
    };
    return JobProgressFlow;
};

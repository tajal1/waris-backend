'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class JobSalesAgent extends Model {
        static associate(models) {
            JobSalesAgent.belongsTo(models.Job, { as: 'job' });
        }
    }
    JobSalesAgent.init(
        {
            jobId: DataTypes.INTEGER,
            agentAccountAgencyId: DataTypes.INTEGER
        },
        {
            sequelize,
            modelName: 'JobSalesAgent'
        }
    );
    JobSalesAgent.getJobSalesAgentById = (id, include = null) => {
        return JobSalesAgent.findByPk(id, { include });
    };
    JobSalesAgent.getJobSalesAgent = (query) => {
        return JobSalesAgent.findOne(query);
    };
    JobSalesAgent.getJobSalesAgents = (query) => {
        return JobSalesAgent.findAndCountAll(query);
    };
    JobSalesAgent.createJobSalesAgent = (data) => {
        const model = {};
        if (data.jobId) model.jobId = +data.jobId;
        if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;

        return JobSalesAgent.create(model);
    };
    JobSalesAgent.updateJobSalesAgent = (model, data) => {
        if (data.jobId) model.jobId = +data.jobId;
        if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;

        return model.save();
    };
    JobSalesAgent.deleteJobSalesAgent = (where) => {
        return JobSalesAgent.destroy({ where });
    };
    return JobSalesAgent;
};

'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class JobWorkStyle extends Model {
        static associate(models) {
            JobWorkStyle.belongsTo(models.Job, { as: 'job' });
        }
    }
    JobWorkStyle.init(
        {
            jobId: DataTypes.INTEGER,
            workStyle: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'JobWorkStyle'
        }
    );
    JobWorkStyle.getJobWorkStyleById = (id, include = null) => {
        return JobWorkStyle.findByPk(id, { include });
    };
    JobWorkStyle.getJobWorkStyle = (query) => {
        return JobWorkStyle.findOne(query);
    };
    JobWorkStyle.getJobWorkStyles = (query) => {
        return JobWorkStyle.findAndCountAll(query);
    };
    JobWorkStyle.createJobWorkStyle = (data) => {
        const model = {};
        if (data.jobId) model.jobId = +data.jobId;
        if (data.workStyle) model.workStyle = data.workStyle;

        return JobWorkStyle.create(model);
    };
    JobWorkStyle.updateJobWorkStyle = (model, data) => {
        if (data.jobId) model.jobId = +data.jobId;
        if (data.workStyle) model.workStyle = data.workStyle;

        return model.save();
    };
    JobWorkStyle.deleteJobWorkStyle = (where) => {
        return JobWorkStyle.destroy({ where });
    };
    return JobWorkStyle;
};

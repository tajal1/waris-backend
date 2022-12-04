'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class JobProgressEvalution extends Model {
        static associate(models) {
            JobProgressEvalution.belongsTo(models.JobProgress, { as: 'jobProgress' });
        }
    }
    JobProgressEvalution.init(
        {
            jobProgressId: DataTypes.INTEGER,
            date: DataTypes.DATE,
            filter: DataTypes.STRING,
            evalution: DataTypes.INTEGER
        },
        {
            sequelize,
            modelName: 'JobProgressEvalution'
        }
    );
    JobProgressEvalution.getJobProgressEvalutionById = (id, include = null) => {
        return JobProgressEvalution.findByPk(id, { include });
    };
    JobProgressEvalution.getJobProgressEvalution = (query) => {
        return JobProgressEvalution.findOne(query);
    };
    JobProgressEvalution.getJobProgressEvalutions = (query) => {
        return JobProgressEvalution.findAndCountAll(query);
    };
    JobProgressEvalution.createJobProgressEvalution = (data) => {
        const model = {};
        if (data.jobProgressId) model.jobProgressId = +data.jobProgressId;
        if (data.date) model.date = data.date;
        if (data.filter) model.filter = data.filter;
        if (data.evalution) model.evalution = +data.evalution;

        return JobProgressEvalution.create(model);
    };
    JobProgressEvalution.updateJobProgressEvalution = (model, data) => {
        if (data.jobProgressId) model.jobProgressId = +data.jobProgressId;
        if (data.date) model.date = data.date;
        if (data.filter) model.filter = data.filter;
        if (data.evalution) model.evalution = +data.evalution;

        return model.save();
    };
    JobProgressEvalution.deleteJobProgressEvalution = (where) => {
        return JobProgressEvalution.destroy({ where });
    };
    return JobProgressEvalution;
};

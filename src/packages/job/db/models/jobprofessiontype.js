'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class JobProfessionType extends Model {
        static associate(models) {
            JobProfessionType.belongsTo(models.Job, { as: 'job' });
        }
    }
    JobProfessionType.init(
        {
            jobId: DataTypes.INTEGER,
            professionType: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'JobProfessionType'
        }
    );
    JobProfessionType.getJobProfessionTypeById = (id, include = null) => {
        return JobProfessionType.findByPk(id, { include });
    };
    JobProfessionType.getJobProfessionType = (query) => {
        return JobProfessionType.findOne(query);
    };
    JobProfessionType.getJobProfessionTypes = (query) => {
        return JobProfessionType.findAndCountAll(query);
    };
    JobProfessionType.createJobProfessionType = (data) => {
        const model = {};
        if (data.jobId) model.jobId = +data.jobId;
        if (data.professionType) model.professionType = data.professionType;

        return JobProfessionType.create(model);
    };
    JobProfessionType.updateJobProfessionType = (model, data) => {
        if (data.jobId) model.jobId = +data.jobId;
        if (data.professionType) model.professionType = data.professionType;

        return model.save();
    };
    JobProfessionType.deleteJobProfessionType = (where) => {
        return JobProfessionType.destroy({ where });
    };
    return JobProfessionType;
};

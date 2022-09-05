'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class JobContractType extends Model {
        static associate(models) {
            JobContractType.belongsTo(models.Job, { as: 'job' });
        }
    }
    JobContractType.init(
        {
            jobId: DataTypes.INTEGER,
            contractType: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'JobContractType'
        }
    );
    JobContractType.getJobContractTypeById = (id, include = null) => {
        return JobContractType.findByPk(id, { include });
    };
    JobContractType.getJobContractType = (query) => {
        return JobContractType.findOne(query);
    };
    JobContractType.getJobContractTypes = (query) => {
        return JobContractType.findAndCountAll(query);
    };
    JobContractType.createJobContractType = (data) => {
        const model = {};
        if (data.jobId) model.jobId = +data.jobId;
        if (data.contractType) model.contractType = data.contractType;

        return JobContractType.create(model);
    };
    JobContractType.updateJobContractType = (model, data) => {
        if (data.jobId) model.jobId = +data.jobId;
        if (data.contractType) model.contractType = data.contractType;

        return model.save();
    };
    JobContractType.deleteJobContractType = (where) => {
        return JobContractType.destroy({ where });
    };
    return JobContractType;
};

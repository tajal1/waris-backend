'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class ChangeLogDetail extends Model {
        static associate(models) {
            ChangeLogDetail.belongsTo(models.AgencyChangeLog, { as: 'agencyChangeLog' });
            ChangeLogDetail.hasMany(models.ChangeLogAttribute, { as: 'changeLogAttributes', sourceKey: 'id' });
        }
    }
    ChangeLogDetail.init(
        {
            agencyChangeLogId: DataTypes.INTEGER,
            service: DataTypes.STRING,
            model: DataTypes.STRING,
            modelId: DataTypes.INTEGER,
            logTimeStamp: DataTypes.INTEGER
        },
        {
            sequelize,
            modelName: 'ChangeLogDetail'
        }
    );
    ChangeLogDetail.getChangeLogDetailById = (id, include = null) => {
        return ChangeLogDetail.findByPk(id, { include });
    };
    ChangeLogDetail.getChangeLogDetail = (query) => {
        return ChangeLogDetail.findOne(query);
    };
    ChangeLogDetail.getChangeLogDetails = (query) => {
        return ChangeLogDetail.findAndCountAll(query);
    };
    ChangeLogDetail.createChangeLogDetail = (data) => {
        const model = {};
        if (data.agencyChangeLogId) model.agencyChangeLogId = +data.agencyChangeLogId;
        if (data.service) model.service = data.service;
        if (data.model) model.model = data.model;
        if (data.modelId) model.modelId = +data.modelId;
        if (data.logTimeStamp) model.logTimeStamp = +data.logTimeStamp;

        return ChangeLogDetail.create(model);
    };
    ChangeLogDetail.updateChangeLogDetail = (model, data) => {
        if (data.agencyChangeLogId) model.agencyChangeLogId = +data.agencyChangeLogId;
        if (data.service) model.service = data.service;
        if (data.model) model.model = data.model;
        if (data.modelId) model.modelId = +data.modelId;
        if (data.logTimeStamp) model.logTimeStamp = +data.logTimeStamp;

        return model.save();
    };
    ChangeLogDetail.deleteChangeLogDetail = (where) => {
        return ChangeLogDetail.destroy({ where });
    };
    return ChangeLogDetail;
};

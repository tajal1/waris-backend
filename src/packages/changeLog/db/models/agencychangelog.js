'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class AgencyChangeLog extends Model {
        static associate(models) {
            AgencyChangeLog.hasMany(models.ChangeLogDetail, { as: 'changeLogDetails', sourceKey: 'id' });
        }
    }
    AgencyChangeLog.init(
        {
            agencyId: DataTypes.INTEGER,
            userId: DataTypes.INTEGER,
            group: DataTypes.STRING,
            actions: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'AgencyChangeLog'
        }
    );
    AgencyChangeLog.getAgencyChangeLogById = (id, include = null) => {
        return AgencyChangeLog.findByPk(id, { include });
    };
    AgencyChangeLog.getAgencyChangeLog = (query) => {
        return AgencyChangeLog.findOne(query);
    };
    AgencyChangeLog.getAgencyChangeLogs = (query) => {
        return AgencyChangeLog.findAndCountAll(query);
    };
    AgencyChangeLog.createAgencyChangeLog = (data) => {
        const model = {};
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.userId) model.userId = +data.userId;
        if (data.group) model.group = data.group;
        if (data.actions) model.actions = data.actions;

        return AgencyChangeLog.create(model);
    };
    AgencyChangeLog.updateAgencyChangeLog = (model, data) => {
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.userId) model.userId = +data.userId;
        if (data.group) model.group = data.group;
        if (data.actions) model.actions = data.actions;

        return model.save();
    };
    AgencyChangeLog.deleteAgencyChangeLog = (where) => {
        return AgencyChangeLog.destroy({ where });
    };
    return AgencyChangeLog;
};

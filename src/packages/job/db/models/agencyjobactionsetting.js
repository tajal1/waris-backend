'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class AgencyJobActionSetting extends Model {
        static associate(models) {
            AgencyJobActionSetting.belongsTo(models.AgencyJobProgressStageState, {
                as: 'agencyJobProgressStageState',
                foreignKey: 'srcJobProgressStageStateId'
            });
            AgencyJobActionSetting.belongsTo(models.AgencyJobActionSettingGroup, { as: 'agencyJobActionSettingGroup' });
            AgencyJobActionSetting.hasOne(models.JobProgressFlow, {
                as: 'jobProgressFlow',
                sourceKey: 'id',
                foreignKey: 'agencyJobActionSettingId'
            });
            AgencyJobActionSetting.hasMany(models.AgencyJobActionSettingActionTransition, {
                as: 'agencyJobActionSettingActionTransitions',
                sourceKey: 'id',
                foreignKey: 'agencyJobActionSettingId'
            });
            AgencyJobActionSetting.hasMany(models.JobActionSettingPermissionAgencyRole, {
                as: 'jobActionSettingPermissionAgencyRoles',
                sourceKey: 'id',
                foreignKey: 'agencyJobActionSettingId'
            });
        }
    }
    AgencyJobActionSetting.init(
        {
            srcJobProgressStageStateId: DataTypes.INTEGER,
            agencyJobActionSettingGroupId: DataTypes.INTEGER,
            name: DataTypes.STRING,
            type: DataTypes.STRING,
            description: DataTypes.STRING,
            isNotCloseable: DataTypes.INTEGER
        },
        {
            sequelize,
            modelName: 'AgencyJobActionSetting'
        }
    );
    AgencyJobActionSetting.getAgencyJobActionSettingById = (id, include = null) => {
        return AgencyJobActionSetting.findByPk(id, { include });
    };
    AgencyJobActionSetting.getAgencyJobActionSetting = (query) => {
        return AgencyJobActionSetting.findOne(query);
    };
    AgencyJobActionSetting.getAgencyJobActionSettings = (query) => {
        return AgencyJobActionSetting.findAndCountAll(query);
    };
    AgencyJobActionSetting.createAgencyJobActionSetting = (data) => {
        const model = {};
        if (data.srcJobProgressStageStateId) model.srcJobProgressStageStateId = +data.srcJobProgressStageStateId;
        if (data.agencyJobActionSettingGroupId)
            model.agencyJobActionSettingGroupId = +data.agencyJobActionSettingGroupId;
        if (data.name) model.name = data.name;
        if (data.type) model.type = data.type;
        if (data.description) model.description = data.description;
        if (data.isNotCloseable) model.isNotCloseable = +data.isNotCloseable;

        return AgencyJobActionSetting.create(model);
    };
    AgencyJobActionSetting.updateAgencyJobActionSetting = (model, data) => {
        if (data.srcJobProgressStageStateId) model.srcJobProgressStageStateId = +data.srcJobProgressStageStateId;
        if (data.agencyJobActionSettingGroupId)
            model.agencyJobActionSettingGroupId = +data.agencyJobActionSettingGroupId;
        if (data.name) model.name = data.name;
        if (data.type) model.type = data.type;
        if (data.description) model.description = data.description;
        if (data.isNotCloseable) model.isNotCloseable = +data.isNotCloseable;

        return model.save();
    };
    AgencyJobActionSetting.deleteAgencyJobActionSetting = (where) => {
        return AgencyJobActionSetting.destroy({ where });
    };
    return AgencyJobActionSetting;
};

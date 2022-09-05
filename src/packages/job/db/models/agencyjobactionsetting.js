'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class AgencyJobActionSetting extends Model {
        static associate(models) {
            AgencyJobActionSetting.hasOne(models.JobProgressFlow, { as: 'jobProgressFlow', sourceKey: 'id' });
            AgencyJobActionSetting.hasMany(models.AgencyJobActionSettingActionTransition, {
                as: 'agencyJobActionSettingActionTransitions',
                sourceKey: 'id'
            });
            AgencyJobActionSetting.belongsTo(models.AgencyJobProgressStageState, {
                as: 'agencyJobProgressStageState'
            });
            AgencyJobActionSetting.hasMany(models.JobActionSettingPermissionAgencyRole, {
                as: 'jobActionSettingPermissionAgencyRoles',
                sourceKey: 'id'
            });
            AgencyJobActionSetting.hasOne(models.AgencyJobActionSettingGroup, {
                as: 'agencyJobActionSettingGroup',
                sourceKey: 'id'
            });
        }
    }
    AgencyJobActionSetting.init(
        {
            srcJobProgressStageStateId: DataTypes.INTEGER,
            jobActionSettingGroupId: DataTypes.INTEGER,
            actionType: DataTypes.STRING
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
        if (data.jobActionSettingGroupId) model.jobActionSettingGroupId = +data.jobActionSettingGroupId;
        if (data.actionType) model.actionType = data.actionType;

        return AgencyJobActionSetting.create(model);
    };
    AgencyJobActionSetting.updateAgencyJobActionSetting = (model, data) => {
        if (data.srcJobProgressStageStateId) model.srcJobProgressStageStateId = +data.srcJobProgressStageStateId;
        if (data.jobActionSettingGroupId) model.jobActionSettingGroupId = +data.jobActionSettingGroupId;
        if (data.actionType) model.actionType = data.actionType;

        return model.save();
    };
    AgencyJobActionSetting.deleteAgencyJobActionSetting = (where) => {
        return AgencyJobActionSetting.destroy({ where });
    };
    return AgencyJobActionSetting;
};

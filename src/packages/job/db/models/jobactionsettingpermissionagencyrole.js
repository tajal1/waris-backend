'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class JobActionSettingPermissionAgencyRole extends Model {
        static associate(models) {
            JobActionSettingPermissionAgencyRole.belongsTo(models.AgencyJobActionSetting, {
                as: 'agencyJobActionSetting'
            });
        }
    }
    JobActionSettingPermissionAgencyRole.init(
        {
            agencyJobActionSettingId: DataTypes.INTEGER,
            agencyRoleId: DataTypes.INTEGER
        },
        {
            sequelize,
            modelName: 'JobActionSettingPermissionAgencyRole'
        }
    );
    JobActionSettingPermissionAgencyRole.getJobActionSettingPermissionAgencyRoleById = (id, include = null) => {
        return JobActionSettingPermissionAgencyRole.findByPk(id, { include });
    };
    JobActionSettingPermissionAgencyRole.getJobActionSettingPermissionAgencyRole = (query) => {
        return JobActionSettingPermissionAgencyRole.findOne(query);
    };
    JobActionSettingPermissionAgencyRole.getJobActionSettingPermissionAgencyRoles = (query) => {
        return JobActionSettingPermissionAgencyRole.findAndCountAll(query);
    };
    JobActionSettingPermissionAgencyRole.createJobActionSettingPermissionAgencyRole = (data) => {
        const model = {};
        if (data.agencyJobActionSettingId) model.agencyJobActionSettingId = +data.agencyJobActionSettingId;
        if (data.agencyRoleId) model.agencyRoleId = +data.agencyRoleId;

        return JobActionSettingPermissionAgencyRole.create(model);
    };
    JobActionSettingPermissionAgencyRole.updateJobActionSettingPermissionAgencyRole = (model, data) => {
        if (data.agencyJobActionSettingId) model.agencyJobActionSettingId = +data.agencyJobActionSettingId;
        if (data.agencyRoleId) model.agencyRoleId = +data.agencyRoleId;

        return model.save();
    };
    JobActionSettingPermissionAgencyRole.deleteJobActionSettingPermissionAgencyRole = (where) => {
        return JobActionSettingPermissionAgencyRole.destroy({ where });
    };
    return JobActionSettingPermissionAgencyRole;
};

'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class AgencyRolePermission extends Model {
        static associate(models) {
            AgencyRolePermission.hasMany(models.AgentAccountAgencyRolePermission, {
                as: 'agentAccountAgencyRolePermissions',
                sourceKey: 'id',
                foreignKey: 'agencyRolePermissionId'
            });
            AgencyRolePermission.belongsTo(models.Agency, { as: 'agency' });
            AgencyRolePermission.belongsTo(models.RolePermission, {
                as: 'rolePermission'
            });
            AgencyRolePermission.belongsTo(models.Role, { as: 'role' });
        }
    }
    AgencyRolePermission.init(
        {
            agencyId: DataTypes.INTEGER,
            rolePermissionId: DataTypes.INTEGER,
            roleId: DataTypes.INTEGER,
            isDisabled: DataTypes.BOOLEAN
        },
        {
            sequelize,
            modelName: 'AgencyRolePermission'
        }
    );
    AgencyRolePermission.getAgencyRolePermissionById = (id, include = null) => {
        return AgencyRolePermission.findByPk(id, { include });
    };
    AgencyRolePermission.getAgencyRolePermission = (query) => {
        return AgencyRolePermission.findOne(query);
    };
    AgencyRolePermission.getAgencyRolePermissions = (query) => {
        return AgencyRolePermission.findAndCountAll(query);
    };
    AgencyRolePermission.createAgencyRolePermission = (data) => {
        const model = {};
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.rolePermissionId) model.rolePermissionId = +data.rolePermissionId;
        if (data.roleId) model.roleId = +data.roleId;
        if (data.isDisabled) model.isDisabled = data.isDisabled;

        return AgencyRolePermission.create(model);
    };
    AgencyRolePermission.updateAgencyRolePermission = (model, data) => {
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.rolePermissionId) model.rolePermissionId = +data.rolePermissionId;
        if (data.roleId) model.roleId = +data.roleId;
        if (data.isDisabled) model.isDisabled = data.isDisabled;

        return model.save();
    };
    AgencyRolePermission.deleteAgencyRolePermission = (where) => {
        return AgencyRolePermission.destroy({ where });
    };
    return AgencyRolePermission;
};

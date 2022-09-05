'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class RolePermission extends Model {
        static associate(models) {
            RolePermission.belongsTo(models.Role, { as: 'role' });
            RolePermission.hasOne(models.AgencyRolePermission, {
                as: 'agencyRolePermission',
                sourceKey: 'id',
                foreignKey: 'rolePermissionId'
            });
        }
    }
    RolePermission.init(
        {
            roleId: DataTypes.INTEGER,
            resourceType: DataTypes.STRING,
            resource: DataTypes.STRING,
            action: DataTypes.STRING,
            attributes: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'RolePermission'
        }
    );
    RolePermission.getRolePermissionById = (id, include = null) => {
        return RolePermission.findByPk(id, { include });
    };
    RolePermission.getRolePermission = (query) => {
        return RolePermission.findOne(query);
    };
    RolePermission.getRolePermissions = (query) => {
        return RolePermission.findAndCountAll(query);
    };
    RolePermission.createRolePermission = (data) => {
        const model = {};
        if (data.roleId) model.roleId = +data.roleId;
        if (data.resourceType) model.resourceType = data.resourceType;
        if (data.resource) model.resource = data.resource;
        if (data.action) model.action = data.action;
        if (data.attributes) model.attributes = data.attributes;

        return RolePermission.create(model);
    };
    RolePermission.updateRolePermission = (model, data) => {
        if (data.roleId) model.roleId = +data.roleId;
        if (data.resourceType) model.resourceType = data.resourceType;
        if (data.resource) model.resource = data.resource;
        if (data.action) model.action = data.action;
        if (data.attributes) model.attributes = data.attributes;

        return model.save();
    };
    RolePermission.deleteRolePermission = (where) => {
        return RolePermission.destroy({ where });
    };
    return RolePermission;
};

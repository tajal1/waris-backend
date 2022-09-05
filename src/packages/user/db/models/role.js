'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class Role extends Model {
        static associate(models) {
            Role.hasMany(models.PartnerAccountRole, {
                as: 'partnerAccountRoles',
                sourceKey: 'id',
                foreignKey: 'roleId'
            });
            Role.hasMany(models.RolePermission, { as: 'rolePermissions', sourceKey: 'id', foreignKey: 'roleId' });
            Role.hasMany(models.AgencyRolePermission, {
                as: 'agencyRolePermissions',
                sourceKey: 'id',
                foreignKey: 'roleId'
            });
        }
    }
    Role.init(
        {
            name: DataTypes.STRING,
            group: DataTypes.STRING,
            tag: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'Role'
        }
    );
    Role.getRoleById = (id, include = null) => {
        return Role.findByPk(id, { include });
    };
    Role.getRole = (query) => {
        return Role.findOne(query);
    };
    Role.getRoles = (query) => {
        return Role.findAndCountAll(query);
    };
    Role.createRole = (data) => {
        const model = {};
        if (data.name) model.name = data.name;
        if (data.group) model.group = data.group;
        if (data.tag) model.tag = data.tag;

        return Role.create(model);
    };
    Role.updateRole = (model, data) => {
        if (data.name) model.name = data.name;
        if (data.group) model.group = data.group;
        if (data.tag) model.tag = data.tag;

        return model.save();
    };
    Role.deleteRole = (where) => {
        return Role.destroy({ where });
    };
    return Role;
};

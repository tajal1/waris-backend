'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class PermissionGroup extends Model {
        static associate(models) {
            PermissionGroup.hasMany(models.PermissionGroupTable, {
                as: 'permissionGroupTables',
                sourceKey: 'id',
                foreignKey: 'permissionGroupId'
            });
        }
    }
    PermissionGroup.init(
        {
            name: DataTypes.STRING,
            group: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'PermissionGroup'
        }
    );
    PermissionGroup.getPermissionGroupById = (id, include = null) => {
        return PermissionGroup.findByPk(id, { include });
    };
    PermissionGroup.getPermissionGroup = (query) => {
        return PermissionGroup.findOne(query);
    };
    PermissionGroup.getPermissionGroups = (query) => {
        return PermissionGroup.findAndCountAll(query);
    };
    PermissionGroup.createPermissionGroup = (data) => {
        const model = {};
        if (data.name) model.name = data.name;
        if (data.group) model.group = data.group;

        return PermissionGroup.create(model);
    };
    PermissionGroup.updatePermissionGroup = (model, data) => {
        if (data.name) model.name = data.name;
        if (data.group) model.group = data.group;

        return model.save();
    };
    PermissionGroup.deletePermissionGroup = (where) => {
        return PermissionGroup.destroy({ where });
    };
    return PermissionGroup;
};

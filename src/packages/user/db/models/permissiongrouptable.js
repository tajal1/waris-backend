'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class PermissionGroupTable extends Model {
        static associate(models) {
            PermissionGroupTable.belongsTo(models.PermissionGroup, {
                as: 'permissionGroup'
            });
            PermissionGroupTable.belongsTo(models.PermissionTable, {
                as: 'permissionTable'
            });
        }
    }
    PermissionGroupTable.init(
        {
            permissionGroupId: DataTypes.INTEGER,
            permissionTableId: DataTypes.INTEGER
        },
        {
            sequelize,
            modelName: 'PermissionGroupTable'
        }
    );
    PermissionGroupTable.getPermissionGroupTableById = (id, include = null) => {
        return PermissionGroupTable.findByPk(id, { include });
    };
    PermissionGroupTable.getPermissionGroupTable = (query) => {
        return PermissionGroupTable.findOne(query);
    };
    PermissionGroupTable.getPermissionGroupTables = (query) => {
        return PermissionGroupTable.findAndCountAll(query);
    };
    PermissionGroupTable.createPermissionGroupTable = (data) => {
        const model = {};
        if (data.permissionGroupId) model.permissionGroupId = +data.permissionGroupId;
        if (data.permissionTableId) model.permissionTableId = +data.permissionTableId;

        return PermissionGroupTable.create(model);
    };
    PermissionGroupTable.updatePermissionGroupTable = (model, data) => {
        if (data.permissionGroupId) model.permissionGroupId = +data.permissionGroupId;
        if (data.permissionTableId) model.permissionTableId = +data.permissionTableId;

        return model.save();
    };
    PermissionGroupTable.deletePermissionGroupTable = (where) => {
        return PermissionGroupTable.destroy({ where });
    };
    return PermissionGroupTable;
};

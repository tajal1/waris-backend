'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class PermissionTable extends Model {
        static associate(models) {
            PermissionTable.hasMany(models.PermissionGroupTable, {
                as: 'permissionGroupTables',
                sourceKey: 'id',
                foreignKey: 'permissionTableId'
            });
        }
    }
    PermissionTable.init(
        {
            name: DataTypes.STRING,
            attributes: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'PermissionTable'
        }
    );
    PermissionTable.getPermissionTableById = (id, include = null) => {
        return PermissionTable.findByPk(id, { include });
    };
    PermissionTable.getPermissionTable = (query) => {
        return PermissionTable.findOne(query);
    };
    PermissionTable.getPermissionTables = (query) => {
        return PermissionTable.findAndCountAll(query);
    };
    PermissionTable.createPermissionTable = (data) => {
        const model = {};
        if (data.name) model.name = data.name;
        if (data.attributes) model.attributes = data.attributes;

        return PermissionTable.create(model);
    };
    PermissionTable.updatePermissionTable = (model, data) => {
        if (data.name) model.name = data.name;
        if (data.attributes) model.attributes = data.attributes;

        return model.save();
    };
    PermissionTable.deletePermissionTable = (where) => {
        return PermissionTable.destroy({ where });
    };
    return PermissionTable;
};

'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    permissionGroupId: DataTypes.INTEGER,
    permissionTableId: DataTypes.INTEGER
};

module.exports = (sequelize: any, DataTypes: any) => {
    class PermissionGroupTable extends Model {
        static associate(models: any) {
            PermissionGroupTable.belongsTo(models.PermissionGroup, {
                as: 'permissionGroup'
            });
            PermissionGroupTable.belongsTo(models.PermissionTable, {
                as: 'permissionTable'
            });
        }

        public static getModelById(id: number, include?: any) {
            return PermissionGroupTable.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return PermissionGroupTable.findOne(query);
        }

        public static getModelCollection(query: any) {
            return PermissionGroupTable.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.permissionGroupId) model.permissionGroupId = +data.permissionGroupId;
            if (data.permissionTableId) model.permissionTableId = +data.permissionTableId;

            return PermissionGroupTable.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.permissionGroupId) model.permissionGroupId = +data.permissionGroupId;
            if (data.permissionTableId) model.permissionTableId = +data.permissionTableId;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return PermissionGroupTable.destroy({ where, transaction });
        }
    }
    PermissionGroupTable.init(Attributes, {
        sequelize,
        modelName: 'PermissionGroupTable'
    });
    return PermissionGroupTable;
};

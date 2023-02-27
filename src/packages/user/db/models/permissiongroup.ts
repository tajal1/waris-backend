'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    name: DataTypes.STRING,
    group: DataTypes.ENUM('public', 'master', 'system', 'agent', 'partner')
};

module.exports = (sequelize: any, DataTypes: any) => {
    class PermissionGroup extends Model {
        static associate(models: any) {
            PermissionGroup.hasMany(models.PermissionGroupResource, {
                as: 'permissionGroupTables',
                sourceKey: 'id',
                foreignKey: 'permissionGroupId'
            });
        }

        public static getModelById(id: number, include?: any) {
            return PermissionGroup.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return PermissionGroup.findOne(query);
        }

        public static getModelCollection(query: any) {
            return PermissionGroup.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.name) model.name = data.name;
            if (data.group) model.group = data.group;

            return PermissionGroup.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.name) model.name = data.name;
            if (data.group) model.group = data.group;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return PermissionGroup.destroy({ where, transaction });
        }
    }
    PermissionGroup.init(Attributes, {
        sequelize,
        modelName: 'PermissionGroup'
    });
    return PermissionGroup;
};

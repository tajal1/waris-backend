'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    name: DataTypes.STRING,
    type: DataTypes.ENUM('api', 'model', 'file', 'page'),
    attributes: DataTypes.JSON
};

module.exports = (sequelize: any, DataTypes: any) => {
    class PermissionTable extends Model {
        static associate(models: any) {
            PermissionTable.hasMany(models.PermissionGroupTable, {
                as: 'permissionGroupTables',
                sourceKey: 'id',
                foreignKey: 'permissionTableId'
            });
        }

        public static getModelById(id: number, include?: any) {
            return PermissionTable.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return PermissionTable.findOne(query);
        }

        public static getModelCollection(query: any) {
            return PermissionTable.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.name) model.name = data.name;
            if (data.type) model.type = data.type;
            if (data.attributes) model.attributes = data.attributes;

            return PermissionTable.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.name) model.name = data.name;
            if (data.type) model.type = data.type;
            if (data.attributes) model.attributes = data.attributes;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return PermissionTable.destroy({ where, transaction });
        }
    }
    PermissionTable.init(Attributes, {
        sequelize,
        modelName: 'PermissionTable'
    });
    return PermissionTable;
};

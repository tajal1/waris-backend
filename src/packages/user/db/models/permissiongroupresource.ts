'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    permissionGroupId: DataTypes.INTEGER,
    permissionTableId: DataTypes.INTEGER
};

module.exports = (sequelize: any, DataTypes: any) => {
    class PermissionGroupResource extends Model {
        static associate(models: any) {
            PermissionGroupResource.belongsTo(models.PermissionGroup, {
                as: 'permissionGroup'
            });
            PermissionGroupResource.belongsTo(models.Resource, {
                as: 'permissionTable'
            });
        }

        public static getModelById(id: number, include?: any) {
            return PermissionGroupResource.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return PermissionGroupResource.findOne(query);
        }

        public static getModelCollection(query: any) {
            return PermissionGroupResource.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.permissionGroupId) model.permissionGroupId = +data.permissionGroupId;
            if (data.permissionTableId) model.permissionTableId = +data.permissionTableId;

            return PermissionGroupResource.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.permissionGroupId) model.permissionGroupId = +data.permissionGroupId;
            if (data.permissionTableId) model.permissionTableId = +data.permissionTableId;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return PermissionGroupResource.destroy({ where, transaction });
        }
    }
    PermissionGroupResource.init(Attributes, {
        sequelize,
        modelName: 'PermissionGroupResource'
    });
    return PermissionGroupResource;
};

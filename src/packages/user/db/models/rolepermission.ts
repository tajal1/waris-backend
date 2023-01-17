'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    roleId: DataTypes.INTEGER,
    resourceType: DataTypes.ENUM('API', 'MODEL', 'FILE'),
    resource: DataTypes.STRING,
    action: DataTypes.ENUM('ALL', 'GET', 'POST', 'PUT', 'PATCH', 'DELETE'),
    attributes: DataTypes.JSON
};

module.exports = (sequelize: any, DataTypes: any) => {
    class RolePermission extends Model {
        static associate(models: any) {
            RolePermission.hasOne(models.AgencyRolePermission, {
                as: 'agencyRolePermissions',
                sourceKey: 'id',
                foreignKey: 'rolePermissionId'
            });
            RolePermission.belongsTo(models.Role, {
                as: 'role'
            });
        }

        public static getModelById(id: number, include?: any) {
            return RolePermission.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return RolePermission.findOne(query);
        }

        public static getModelCollection(query: any) {
            return RolePermission.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.roleId) model.roleId = +data.roleId;
            if (data.resourceType) model.resourceType = data.resourceType;
            if (data.resource) model.resource = data.resource;
            if (data.action) model.action = data.action;
            if (data.attributes) model.attributes = data.attributes;

            return RolePermission.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.roleId) model.roleId = +data.roleId;
            if (data.resourceType) model.resourceType = data.resourceType;
            if (data.resource) model.resource = data.resource;
            if (data.action) model.action = data.action;
            if (data.attributes) model.attributes = data.attributes;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return RolePermission.destroy({ where, transaction });
        }
    }
    RolePermission.init(Attributes, {
        sequelize,
        modelName: 'RolePermission'
    });
    return RolePermission;
};

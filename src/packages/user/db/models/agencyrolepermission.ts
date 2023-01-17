'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    agencyId: DataTypes.INTEGER,
    rolePermissionId: DataTypes.INTEGER,
    roleId: DataTypes.INTEGER,
    isDisabled: DataTypes.BOOLEAN
};

module.exports = (sequelize: any, DataTypes: any) => {
    class AgencyRolePermission extends Model {
        static associate(models: any) {
            AgencyRolePermission.hasMany(models.AgentAccountAgencyRolePermission, {
                as: 'agentAccountAgencyRolePermissions',
                sourceKey: 'id',
                foreignKey: 'agencyRolePermissionId'
            });
            AgencyRolePermission.belongsTo(models.Agency, {
                as: 'agency'
            });
            AgencyRolePermission.belongsTo(models.RolePermission, {
                as: 'rolePermission'
            });
            AgencyRolePermission.belongsTo(models.Role, {
                as: 'role'
            });
        }

        public static getModelById(id: number, include?: any) {
            return AgencyRolePermission.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return AgencyRolePermission.findOne(query);
        }

        public static getModelCollection(query: any) {
            return AgencyRolePermission.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.rolePermissionId) model.rolePermissionId = +data.rolePermissionId;
            if (data.roleId) model.roleId = +data.roleId;
            if ('isDisabled' in data) model.isDisabled = data.isDisabled;

            return AgencyRolePermission.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.rolePermissionId) model.rolePermissionId = +data.rolePermissionId;
            if (data.roleId) model.roleId = +data.roleId;
            if ('isDisabled' in data) model.isDisabled = data.isDisabled;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return AgencyRolePermission.destroy({ where, transaction });
        }
    }
    AgencyRolePermission.init(Attributes, {
        sequelize,
        modelName: 'AgencyRolePermission'
    });
    return AgencyRolePermission;
};

'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    name: DataTypes.STRING,
    group: DataTypes.ENUM('public', 'master', 'system', 'agent', 'partner'),
    tag: DataTypes.ENUM('default', 'custom')
};

module.exports = (sequelize: any, DataTypes: any) => {
    class Role extends Model {
        static associate(models: any) {
            Role.hasMany(models.PartnerAccountRole, {
                as: 'partnerAccountRoles',
                sourceKey: 'id',
                foreignKey: 'roleId'
            });
            Role.hasMany(models.RolePermission, {
                as: 'rolePermissions',
                sourceKey: 'id',
                foreignKey: 'roleId'
            });
            Role.hasMany(models.AgencyRole, {
                as: 'agencyRoles',
                sourceKey: 'id',
                foreignKey: 'roleId'
            });
            Role.hasMany(models.AgentAccountRole, {
                as: 'agentAccountRoles',
                sourceKey: 'id',
                foreignKey: 'roleId'
            });
        }

        public static getModelById(id: number, include?: any) {
            return Role.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return Role.findOne(query);
        }

        public static getModelCollection(query: any) {
            return Role.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.name) model.name = data.name;
            if (data.group) model.group = data.group;
            if (data.tag) model.tag = data.tag;

            return Role.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.name) model.name = data.name;
            if (data.group) model.group = data.group;
            if (data.tag) model.tag = data.tag;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return Role.destroy({ where, transaction });
        }
    }
    Role.init(Attributes, {
        sequelize,
        modelName: 'Role'
    });
    return Role;
};

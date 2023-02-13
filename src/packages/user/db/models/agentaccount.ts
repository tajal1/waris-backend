'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    agentId: DataTypes.INTEGER,
    password: DataTypes.TEXT,
    salt: DataTypes.STRING,
    domain: DataTypes.STRING,
    isDisabled: DataTypes.BOOLEAN,
    assignedRoleNames: DataTypes.JSON
};

module.exports = (sequelize: any, DataTypes: any) => {
    class AgentAccount extends Model {
        static associate(models: any) {
            AgentAccount.hasOne(models.AgentAccountAgency, {
                as: 'agentAccountAgency',
                sourceKey: 'id',
                foreignKey: 'agentAccountId'
            });
            AgentAccount.hasOne(models.AgentAccountProfile, {
                as: 'agentAccountProfile',
                sourceKey: 'id',
                foreignKey: 'agentAccountId'
            });
            AgentAccount.hasMany(models.AgentAccountRole, {
                as: 'agentAccountRoles',
                sourceKey: 'id',
                foreignKey: 'agentAccountId'
            });
            AgentAccount.belongsTo(models.Agent, {
                as: 'agent'
            });
        }

        public static getModelById(id: number, include?: any) {
            return AgentAccount.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return AgentAccount.findOne(query);
        }

        public static getModelCollection(query: any) {
            return AgentAccount.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.agentId) model.agentId = +data.agentId;
            if (data.password) model.password = data.password;
            if (data.salt) model.salt = data.salt;
            if (data.domain) model.domain = data.domain;
            if ('isDisabled' in data) model.isDisabled = data.isDisabled;
            if (data.assignedRoleNames) model.assignedRoleNames = data.assignedRoleNames;

            return AgentAccount.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.agentId) model.agentId = +data.agentId;
            if (data.password) model.password = data.password;
            if (data.salt) model.salt = data.salt;
            if (data.domain) model.domain = data.domain;
            if ('isDisabled' in data) model.isDisabled = data.isDisabled;
            if (data.assignedRoleNames) model.assignedRoleNames = data.assignedRoleNames;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return AgentAccount.destroy({ where, transaction });
        }
    }
    AgentAccount.init(Attributes, {
        defaultScope: {
            attributes: {
                exclude: ['password']
            }
        },
        scopes: {
            withPassword: {}
        },
        sequelize,
        modelName: 'AgentAccount'
    });
    return AgentAccount;
};

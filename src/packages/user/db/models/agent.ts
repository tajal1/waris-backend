'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    email: DataTypes.STRING,
    isEmailVerified: DataTypes.BOOLEAN
};

module.exports = (sequelize: any, DataTypes: any) => {
    class Agent extends Model {
        static associate(models: any) {
            Agent.hasMany(models.AgentAccount, {
                as: 'agentAccounts',
                sourceKey: 'id',
                foreignKey: 'agentId'
            });
        }

        public static getModelById(id: number, include?: any) {
            return Agent.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return Agent.findOne(query);
        }

        public static getModelCollection(query: any) {
            return Agent.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.email) model.email = data.email;
            if ('isEmailVerified' in data) model.isEmailVerified = data.isEmailVerified;

            return Agent.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.email) model.email = data.email;
            if ('isEmailVerified' in data) model.isEmailVerified = data.isEmailVerified;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return Agent.destroy({ where, transaction });
        }
    }
    Agent.init(Attributes, {
        sequelize,
        modelName: 'Agent'
    });
    return Agent;
};

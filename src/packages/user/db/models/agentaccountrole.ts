'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    agentAccountId: DataTypes.INTEGER,
    roleId: DataTypes.INTEGER
};

module.exports = (sequelize: any, DataTypes: any) => {
    class AgentAccountRole extends Model {
        static associate(models: any) {
            AgentAccountRole.belongsTo(models.AgentAccount, {
                as: 'agentAccount'
            });
            AgentAccountRole.belongsTo(models.Role, {
                as: 'role'
            });
        }

        public static getModelById(id: number, include?: any) {
            return AgentAccountRole.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return AgentAccountRole.findOne(query);
        }

        public static getModelCollection(query: any) {
            return AgentAccountRole.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.agentAccountId) model.agentAccountId = +data.agentAccountId;
            if (data.roleId) model.roleId = +data.roleId;

            return AgentAccountRole.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.agentAccountId) model.agentAccountId = +data.agentAccountId;
            if (data.roleId) model.roleId = +data.roleId;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return AgentAccountRole.destroy({ where, transaction });
        }
    }
    AgentAccountRole.init(Attributes, {
        sequelize,
        modelName: 'AgentAccountRole'
    });
    return AgentAccountRole;
};

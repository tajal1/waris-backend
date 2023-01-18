'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    agentAccountProfileId: DataTypes.INTEGER,
    sharedAgentAccountProfileId: DataTypes.INTEGER
};

module.exports = (sequelize: any, DataTypes: any) => {
    class AgentAccountProfileSharing extends Model {
        static associate(models: any) {
            AgentAccountProfileSharing.belongsTo(models.AgentAccountProfile, {
                as: 'agentAccountProfile'
            });
            AgentAccountProfileSharing.belongsTo(models.AgentAccountProfile, {
                as: 'sharedAgentAccountProfile'
            });
        }

        public static getModelById(id: number, include?: any) {
            return AgentAccountProfileSharing.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return AgentAccountProfileSharing.findOne(query);
        }

        public static getModelCollection(query: any) {
            return AgentAccountProfileSharing.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.agentAccountProfileId) model.agentAccountProfileId = +data.agentAccountProfileId;
            if (data.sharedAgentAccountProfileId) model.sharedAgentAccountProfileId = +data.sharedAgentAccountProfileId;

            return AgentAccountProfileSharing.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.agentAccountProfileId) model.agentAccountProfileId = +data.agentAccountProfileId;
            if (data.sharedAgentAccountProfileId) model.sharedAgentAccountProfileId = +data.sharedAgentAccountProfileId;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return AgentAccountProfileSharing.destroy({ where, transaction });
        }
    }
    AgentAccountProfileSharing.init(Attributes, {
        sequelize,
        modelName: 'AgentAccountProfileSharing'
    });
    return AgentAccountProfileSharing;
};

'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class AgentAccount extends Model {
        static associate(models) {
            AgentAccount.belongsTo(models.Agent, { as: 'agent', referenceKey: 'id', foreignKey: 'agentId' });
            AgentAccount.hasOne(models.AgentAccountProfile, {
                as: 'agentAccountProfile',
                referenceKey: 'id',
                foreignKey: 'agentAccountId'
            });
        }
    }
    AgentAccount.init(
        {
            agentId: DataTypes.INTEGER,
            password: DataTypes.STRING,
            isDisabled: DataTypes.STRING
        },
        {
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
        }
    );
    AgentAccount.getAgentAccountById = (id, include = null) => {
        return AgentAccount.findByPk(id, { include });
    };
    AgentAccount.getAgentAccount = (query) => {
        return AgentAccount.findOne(query);
    };
    AgentAccount.getAgentAccounts = (query) => {
        return AgentAccount.findAndCountAll(query);
    };
    AgentAccount.createAgentAccount = (data) => {
        var model = {};
        if (data.agentId) model.agentId = +data.agentId;
        if (data.password) model.password = data.password;
        if ('isDisabled' in data) model.isDisabled = data.isDisabled;

        return AgentAccount.create(model);
    };
    AgentAccount.updateAgentAccount = (model, data) => {
        if (data.agentId) model.agentId = +data.agentId;
        if (data.password) model.password = data.password;
        if ('isDisabled' in data) model.isDisabled = data.isDisabled;

        return model.save();
    };
    AgentAccount.deleteAgentAccount = (where) => {
        return AgentAccount.destroy({ where });
    };
    return AgentAccount;
};

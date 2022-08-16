'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class Agent extends Model {
        static associate(models) {
            Agent.hasMany(models.AgentAccount, { as: 'agentAccounts', referenceKey: 'id', foreignKey: 'agentId' });
        }
    }
    Agent.init(
        {
            email: DataTypes.STRING,
            isEmailVerified: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'Agent'
        }
    );
    Agent.getAgentById = (id, include = null) => {
        return Agent.findByPk(id, { include });
    };
    Agent.getAgent = (query) => {
        return Agent.findOne(query);
    };
    Agent.getAgents = (query) => {
        return Agent.findAndCountAll(query);
    };
    Agent.createAgent = (data) => {
        var model = {};

        if (data.email) model.email = data.email;
        if ('isEmailVerified' in data) model.isEmailVerified = data.isEmailVerified;

        return Agent.create(model);
    };
    Agent.updateAgent = (model, data) => {
        if (data.email) model.email = data.email;
        if ('isEmailVerified' in data) model.isEmailVerified = data.isEmailVerified;

        return model.save();
    };
    Agent.deleteAgent = (where) => {
        return Agent.destroy({ where });
    };
    return Agent;
};

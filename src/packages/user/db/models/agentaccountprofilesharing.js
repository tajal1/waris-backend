'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class AgentAccountProfileSharing extends Model {
        static associate(models) {
            AgentAccountProfileSharing.belongsTo(models.AgentAccountProfile, {
                as: 'agentAccountProfile'
            });
            AgentAccountProfileSharing.belongsTo(models.AgentAccountProfile, {
                as: 'sharedAgentAccountProfile'
            });
        }
    }
    AgentAccountProfileSharing.init(
        {
            agentAccountProfileId: DataTypes.INTEGER,
            sharedAgentAccountProfileId: DataTypes.INTEGER
        },
        {
            sequelize,
            modelName: 'AgentAccountProfileSharing'
        }
    );
    AgentAccountProfileSharing.getAgentAccountProfileSharingById = (id, include = null) => {
        return AgentAccountProfileSharing.findByPk(id, { include });
    };
    AgentAccountProfileSharing.getAgentAccountProfileSharing = (query) => {
        return AgentAccountProfileSharing.findOne(query);
    };
    AgentAccountProfileSharing.getAgentAccountProfileSharings = (query) => {
        return AgentAccountProfileSharing.findAndCountAll(query);
    };
    AgentAccountProfileSharing.createAgentAccountProfileSharing = (data) => {
        const model = {};
        if (data.agentAccountProfileId) model.agentAccountProfileId = +data.agentAccountProfileId;
        if (data.sharedAgentAccountProfileId) model.sharedAgentAccountProfileId = +data.sharedAgentAccountProfileId;

        return AgentAccountProfileSharing.create(model);
    };
    AgentAccountProfileSharing.updateAgentAccountProfileSharing = (model, data) => {
        if (data.agentAccountProfileId) model.agentAccountProfileId = +data.agentAccountProfileId;
        if (data.sharedAgentAccountProfileId) model.sharedAgentAccountProfileId = +data.sharedAgentAccountProfileId;

        return model.save();
    };
    AgentAccountProfileSharing.deleteAgentAccountProfileSharing = (where) => {
        return AgentAccountProfileSharing.destroy({ where });
    };
    return AgentAccountProfileSharing;
};

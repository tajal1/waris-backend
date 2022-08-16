'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class AgentAccountProfile extends Model {
        static associate(models) {
            AgentAccountProfile.belongsTo(models.AgentAccount, {
                as: 'agentAccount',
                referenceKey: 'id',
                foreignKey: 'agentAccountId'
            });
        }
    }
    AgentAccountProfile.init(
        {
            agentAccountId: DataTypes.INTEGER,
            name: DataTypes.STRING,
            profileImageURL: DataTypes.STRING,
            salesforceId: DataTypes.STRING,
            agentUId: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'AgentAccountProfile'
        }
    );
    AgentAccountProfile.getAgentAccountProfileById = (id, include = null) => {
        return AgentAccountProfile.findByPk(id, { include });
    };
    AgentAccountProfile.getAgentAccountProfile = (query) => {
        return AgentAccountProfile.findOne(query);
    };
    AgentAccountProfile.getAgentAccountProfiles = (query) => {
        return AgentAccountProfile.findAndCountAll(query);
    };
    AgentAccountProfile.createAgentAccountProfile = (data) => {
        var model = {};
        if (data.agentAccountId) model.agentAccountId = data.agentAccountId;
        if (data.name) model.name = data.name;
        if (data.profileImageURL) model.profileImageURL = data.profileImageURL;
        if (data.salesforceId) model.salesforceId = data.salesforceId;
        if (data.agentUId) model.agentUId = data.agentUId;

        return AgentAccountProfile.create(model);
    };
    AgentAccountProfile.updateAgentAccountProfile = (model, data) => {
        if (data.agentAccountId) model.agentAccountId = data.agentAccountId;
        if (data.name) model.name = data.name;
        if (data.profileImageURL) model.profileImageURL = data.profileImageURL;
        if (data.salesforceId) model.salesforceId = data.salesforceId;
        if (data.agentUId) model.agentUId = data.agentUId;

        return model.save();
    };
    AgentAccountProfile.deleteAgentAccountProfile = (where) => {
        return AgentAccountProfile.destroy({ where });
    };
    return AgentAccountProfile;
};

'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class AgentAccountProfile extends Model {
        static associate(models) {
            AgentAccountProfile.belongsTo(models.AgentAccount, {
                as: 'agentAccount'
            });
            AgentAccountProfile.hasMany(models.AgentAccountProfileSharing, {
                as: 'agentAccountProfileSharings',
                sourceKey: 'id',
                foreignKey: 'agentAccountProfileId'
            });
            AgentAccountProfile.hasMany(models.AgentAccountProfileSharing, {
                as: 'sharedAgentAccountProfiles',
                sourceKey: 'id',
                foreignKey: 'sharedAgentAccountProfileId'
            });
        }
    }
    AgentAccountProfile.init(
        {
            agentAccountId: DataTypes.INTEGER,
            name: DataTypes.STRING,
            profileImageURL: DataTypes.STRING,
            salesforceId: DataTypes.STRING,
            agentUID: DataTypes.STRING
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
        const model = {};
        if (data.agentAccountId) model.agentAccountId = +data.agentAccountId;
        if (data.name) model.name = data.name;
        if (data.profileImageURL) model.profileImageURL = data.profileImageURL;
        if (data.salesforceId) model.salesforceId = data.salesforceId;
        if (data.agentUID) model.agentUID = data.agentUID;

        return AgentAccountProfile.create(model);
    };
    AgentAccountProfile.updateAgentAccountProfile = (model, data) => {
        if (data.agentAccountId) model.agentAccountId = +data.agentAccountId;
        if (data.name) model.name = data.name;
        if (data.profileImageURL) model.profileImageURL = data.profileImageURL;
        if (data.salesforceId) model.salesforceId = data.salesforceId;
        if (data.agentUID) model.agentUID = data.agentUID;

        return model.save();
    };
    AgentAccountProfile.deleteAgentAccountProfile = (where) => {
        return AgentAccountProfile.destroy({ where });
    };
    return AgentAccountProfile;
};

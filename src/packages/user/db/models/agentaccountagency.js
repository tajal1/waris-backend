'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class AgentAccountAgency extends Model {
        static associate(models) {
            AgentAccountAgency.belongsTo(models.AgentAccount, {
                as: 'agentAccount',
                referenceKey: 'id',
                foreignKey: 'agentAccountId'
            });
            AgentAccountAgency.belongsTo(models.Agency, { as: 'agency', referenceKey: 'id', foreignKey: 'agencyId' });
        }
    }
    AgentAccountAgency.init(
        {
            agentAccountId: DataTypes.STRING,
            agencyId: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'AgentAccountAgency'
        }
    );
    AgentAccountAgency.getAgentAccountAgencyById = (id, include = null) => {
        return AgentAccountAgency.findByPk(id, { include });
    };
    AgentAccountAgency.getAgentAccountAgency = (query) => {
        return AgentAccountAgency.findOne(query);
    };
    AgentAccountAgency.getAgentAccountAgencies = (query) => {
        return AgentAccountAgency.findAndCountAll(query);
    };
    AgentAccountAgency.createAgentAccountAgency = (data) => {
        var model = {};
        if (data.agentAccountId) model.agentAccountId = data.agentAccountId;
        if (data.agencyId) model.agencyId = data.agencyId;

        return AgentAccountAgency.create(model);
    };
    AgentAccountAgency.updateAgentAccountAgency = (model, data) => {
        if (data.agentAccountId) model.agentAccountId = data.agentAccountId;
        if (data.agencyId) model.agencyId = data.agencyId;

        return model.save();
    };
    AgentAccountAgency.deleteAgentAccountAgency = (where) => {
        return AgentAccountAgency.destroy({ where });
    };
    return AgentAccountAgency;
};

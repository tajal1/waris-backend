'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class AgentAccountAgencyPartnerAccountAgencyFavorite extends Model {
        static associate(models) {
            AgentAccountAgencyPartnerAccountAgencyFavorite.belongsTo(models.PartnerAccountAgency, {
                as: 'partnerAccountAgency'
            });
            AgentAccountAgencyPartnerAccountAgencyFavorite.belongsTo(models.AgentAccountAgency, {
                as: 'agentAccountAgency'
            });
        }
    }
    AgentAccountAgencyPartnerAccountAgencyFavorite.init(
        {
            agentAccountAgencyId: DataTypes.INTEGER,
            partnerAccountAgencyId: DataTypes.INTEGER,
            isFavorite: DataTypes.INTEGER
        },
        {
            sequelize,
            modelName: 'AgentAccountAgencyPartnerAccountAgencyFavorite'
        }
    );
    AgentAccountAgencyPartnerAccountAgencyFavorite.getAgentAccountAgencyPartnerAccountAgencyFavoriteById = (
        id,
        include = null
    ) => {
        return AgentAccountAgencyPartnerAccountAgencyFavorite.findByPk(id, { include });
    };
    AgentAccountAgencyPartnerAccountAgencyFavorite.getAgentAccountAgencyPartnerAccountAgencyFavorite = (query) => {
        return AgentAccountAgencyPartnerAccountAgencyFavorite.findOne(query);
    };
    AgentAccountAgencyPartnerAccountAgencyFavorite.getAgentAccountAgencyPartnerAccountAgencyFavorites = (query) => {
        return AgentAccountAgencyPartnerAccountAgencyFavorite.findAndCountAll(query);
    };
    AgentAccountAgencyPartnerAccountAgencyFavorite.createAgentAccountAgencyPartnerAccountAgencyFavorite = (data) => {
        const model = {};
        if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
        if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
        if (data.isFavorite) model.isFavorite = +data.isFavorite;

        return AgentAccountAgencyPartnerAccountAgencyFavorite.create(model);
    };
    AgentAccountAgencyPartnerAccountAgencyFavorite.updateAgentAccountAgencyPartnerAccountAgencyFavorite = (
        model,
        data
    ) => {
        if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
        if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
        if (data.isFavorite) model.isFavorite = +data.isFavorite;

        return model.save();
    };
    AgentAccountAgencyPartnerAccountAgencyFavorite.deleteAgentAccountAgencyPartnerAccountAgencyFavorite = (where) => {
        return AgentAccountAgencyPartnerAccountAgencyFavorite.destroy({ where });
    };
    return AgentAccountAgencyPartnerAccountAgencyFavorite;
};

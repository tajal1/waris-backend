'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class AgentAccountAgency extends Model {
        static associate(models) {
            AgentAccountAgency.belongsTo(models.AgentAccount, {
                as: 'agentAccount'
            });
            AgentAccountAgency.belongsTo(models.Agency, { as: 'agency' });
            AgentAccountAgency.hasMany(models.AgentAccountAgencyRolePermission, {
                as: 'agentAccountAgencyRolePermissions',
                sourceKey: 'id',
                foreignKey: 'agentAccountAgencyId'
            });
            AgentAccountAgency.hasMany(models.AgencyClientMemo, {
                as: 'agencyClientMemos',
                sourceKey: 'id',
                foreignKey: 'agentAccountAgencyId'
            });
            AgentAccountAgency.hasMany(models.AgencyClientContactMemo, {
                as: 'agencyClientContactMemos',
                sourceKey: 'id',
                foreignKey: 'agentAccountAgencyId'
            });
            AgentAccountAgency.hasMany(models.PartnerAccountAgencyAgentAccountAgencyMemo, {
                as: 'partnerAccountAgencyAgentAccountAgencyMemos',
                sourceKey: 'id',
                foreignKey: 'agentAccountAgencyId'
            });
            AgentAccountAgency.hasMany(models.AgentAccountAgencyCounselingTimesSlot, {
                as: 'agentAccountAgencyCounselingTimesSlots',
                sourceKey: 'id',
                foreignKey: 'agentAccountAgencyId'
            });
            AgentAccountAgency.hasMany(models.MeetingSchedule, {
                as: 'meetingSchedules',
                sourceKey: 'id',
                foreignKey: 'agentAccountAgencyId'
            });
            AgentAccountAgency.hasMany(models.AgentAccountAgencyPartnerAccountAgencyFavorite, {
                as: 'agentAccountAgencyPartnerAccountAgencyFavorites',
                sourceKey: 'id',
                foreignKey: 'agentAccountAgencyId'
            });
            AgentAccountAgency.hasMany(models.AgencyClient, {
                as: 'agencyClients',
                sourceKey: 'id',
                foreignKey: 'salesAgentAccountAgencyId'
            });
        }
    }
    AgentAccountAgency.init(
        {
            agentAccountId: DataTypes.INTEGER,
            agencyId: DataTypes.INTEGER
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
        const model = {};
        if (data.agentAccountId) model.agentAccountId = +data.agentAccountId;
        if (data.agencyId) model.agencyId = +data.agencyId;

        return AgentAccountAgency.create(model);
    };
    AgentAccountAgency.updateAgentAccountAgency = (model, data) => {
        if (data.agentAccountId) model.agentAccountId = +data.agentAccountId;
        if (data.agencyId) model.agencyId = +data.agencyId;

        return model.save();
    };
    AgentAccountAgency.deleteAgentAccountAgency = (where) => {
        return AgentAccountAgency.destroy({ where });
    };
    return AgentAccountAgency;
};

'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class AgencyClientMemo extends Model {
        static associate(models) {
            AgencyClientMemo.belongsTo(models.AgencyClient, {
                as: 'agencyClient'
            });
            AgencyClientMemo.belongsTo(models.AgentAccountAgency, {
                as: 'agentAccountAgency'
            });
        }
    }
    AgencyClientMemo.init(
        {
            agencyClientId: DataTypes.INTEGER,
            agentAccountAgencyId: DataTypes.INTEGER,
            timestamp: DataTypes.INTEGER,
            note: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'AgencyClientMemo'
        }
    );
    AgencyClientMemo.getAgencyClientMemoById = (id, include = null) => {
        return AgencyClientMemo.findByPk(id, { include });
    };
    AgencyClientMemo.getAgencyClientMemo = (query) => {
        return AgencyClientMemo.findOne(query);
    };
    AgencyClientMemo.getAgencyClientMemos = (query) => {
        return AgencyClientMemo.findAndCountAll(query);
    };
    AgencyClientMemo.createAgencyClientMemo = (data) => {
        const model = {};
        if (data.agencyClientId) model.agencyClientId = +data.agencyClientId;
        if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
        if (data.timestamp) model.timestamp = +data.timestamp;
        if (data.note) model.note = data.note;

        return AgencyClientMemo.create(model);
    };
    AgencyClientMemo.updateAgencyClientMemo = (model, data) => {
        if (data.agencyClientId) model.agencyClientId = +data.agencyClientId;
        if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
        if (data.timestamp) model.timestamp = +data.timestamp;
        if (data.note) model.note = data.note;

        return model.save();
    };
    AgencyClientMemo.deleteAgencyClientMemo = (where) => {
        return AgencyClientMemo.destroy({ where });
    };
    return AgencyClientMemo;
};

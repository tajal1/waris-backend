'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class AgencyClientContactMemo extends Model {
        static associate(models) {
            AgencyClientContactMemo.belongsTo(models.AgencyClientContact, {
                as: 'agencyClientContact'
            });
            AgencyClientContactMemo.belongsTo(models.AgentAccountAgency, {
                as: 'agentAccountAgency'
            });
        }
    }
    AgencyClientContactMemo.init(
        {
            agencyClientContactId: DataTypes.INTEGER,
            agentAccountAgencyId: DataTypes.INTEGER,
            timestamp: DataTypes.INTEGER,
            note: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'AgencyClientContactMemo'
        }
    );
    AgencyClientContactMemo.getAgencyClientContactMemoById = (id, include = null) => {
        return AgencyClientContactMemo.findByPk(id, { include });
    };
    AgencyClientContactMemo.getAgencyClientContactMemo = (query) => {
        return AgencyClientContactMemo.findOne(query);
    };
    AgencyClientContactMemo.getAgencyClientContactMemos = (query) => {
        return AgencyClientContactMemo.findAndCountAll(query);
    };
    AgencyClientContactMemo.createAgencyClientContactMemo = (data) => {
        const model = {};
        if (data.agencyClientContactId) model.agencyClientContactId = +data.agencyClientContactId;
        if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
        if (data.timestamp) model.timestamp = +data.timestamp;
        if (data.note) model.note = data.note;

        return AgencyClientContactMemo.create(model);
    };
    AgencyClientContactMemo.updateAgencyClientContactMemo = (model, data) => {
        if (data.agencyClientContactId) model.agencyClientContactId = +data.agencyClientContactId;
        if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
        if (data.timestamp) model.timestamp = +data.timestamp;
        if (data.note) model.note = data.note;

        return model.save();
    };
    AgencyClientContactMemo.deleteAgencyClientContactMemo = (where) => {
        return AgencyClientContactMemo.destroy({ where });
    };
    return AgencyClientContactMemo;
};

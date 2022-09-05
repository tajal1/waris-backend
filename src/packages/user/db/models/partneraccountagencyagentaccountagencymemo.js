'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class PartnerAccountAgencyAgentAccountAgencyMemo extends Model {
        static associate(models) {
            PartnerAccountAgencyAgentAccountAgencyMemo.belongsTo(models.PartnerAccountAgency, {
                as: 'partnerAccountAgency'
            });
            PartnerAccountAgencyAgentAccountAgencyMemo.belongsTo(models.AgentAccountAgency, {
                as: 'agentAccountAgency'
            });
        }
    }
    PartnerAccountAgencyAgentAccountAgencyMemo.init(
        {
            partnerAccountAgencyId: DataTypes.INTEGER,
            agentAccountAgencyId: DataTypes.INTEGER,
            timestamp: DataTypes.INTEGER,
            note: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'PartnerAccountAgencyAgentAccountAgencyMemo'
        }
    );
    PartnerAccountAgencyAgentAccountAgencyMemo.getPartnerAccountAgencyAgentAccountAgencyMemoById = (
        id,
        include = null
    ) => {
        return PartnerAccountAgencyAgentAccountAgencyMemo.findByPk(id, { include });
    };
    PartnerAccountAgencyAgentAccountAgencyMemo.getPartnerAccountAgencyAgentAccountAgencyMemo = (query) => {
        return PartnerAccountAgencyAgentAccountAgencyMemo.findOne(query);
    };
    PartnerAccountAgencyAgentAccountAgencyMemo.getPartnerAccountAgencyAgentAccountAgencyMemos = (query) => {
        return PartnerAccountAgencyAgentAccountAgencyMemo.findAndCountAll(query);
    };
    PartnerAccountAgencyAgentAccountAgencyMemo.createPartnerAccountAgencyAgentAccountAgencyMemo = (data) => {
        const model = {};
        if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
        if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
        if (data.timestamp) model.timestamp = +data.timestamp;
        if (data.note) model.note = data.note;

        return PartnerAccountAgencyAgentAccountAgencyMemo.create(model);
    };
    PartnerAccountAgencyAgentAccountAgencyMemo.updatePartnerAccountAgencyAgentAccountAgencyMemo = (model, data) => {
        if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
        if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
        if (data.timestamp) model.timestamp = +data.timestamp;
        if (data.note) model.note = data.note;

        return model.save();
    };
    PartnerAccountAgencyAgentAccountAgencyMemo.deletePartnerAccountAgencyAgentAccountAgencyMemo = (where) => {
        return PartnerAccountAgencyAgentAccountAgencyMemo.destroy({ where });
    };
    return PartnerAccountAgencyAgentAccountAgencyMemo;
};

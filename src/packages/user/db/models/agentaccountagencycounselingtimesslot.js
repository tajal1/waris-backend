'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class AgentAccountAgencyCounselingTimesSlot extends Model {
        static associate(models) {
            AgentAccountAgencyCounselingTimesSlot.belongsTo(models.AgentAccountAgency, {
                as: 'agentAccountAgency'
            });
        }
    }
    AgentAccountAgencyCounselingTimesSlot.init(
        {
            agentAccountAgencyId: DataTypes.INTEGER,
            startTime: DataTypes.DATE,
            timeStamp: DataTypes.INTEGER,
            minuteDuration: DataTypes.INTEGER,
            isBlocked: DataTypes.INTEGER
        },
        {
            sequelize,
            modelName: 'AgentAccountAgencyCounselingTimesSlot'
        }
    );
    AgentAccountAgencyCounselingTimesSlot.getAgentAccountAgencyCounselingTimesSlotById = (id, include = null) => {
        return AgentAccountAgencyCounselingTimesSlot.findByPk(id, { include });
    };
    AgentAccountAgencyCounselingTimesSlot.getAgentAccountAgencyCounselingTimesSlot = (query) => {
        return AgentAccountAgencyCounselingTimesSlot.findOne(query);
    };
    AgentAccountAgencyCounselingTimesSlot.getAgentAccountAgencyCounselingTimesSlots = (query) => {
        return AgentAccountAgencyCounselingTimesSlot.findAndCountAll(query);
    };
    AgentAccountAgencyCounselingTimesSlot.createAgentAccountAgencyCounselingTimesSlot = (data) => {
        const model = {};
        if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
        if (data.startTime) model.startTime = data.startTime;
        if (data.timeStamp) model.timeStamp = +data.timeStamp;
        if (data.minuteDuration) model.minuteDuration = +data.minuteDuration;
        if (data.isBlocked) model.isBlocked = +data.isBlocked;

        return AgentAccountAgencyCounselingTimesSlot.create(model);
    };
    AgentAccountAgencyCounselingTimesSlot.updateAgentAccountAgencyCounselingTimesSlot = (model, data) => {
        if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
        if (data.startTime) model.startTime = data.startTime;
        if (data.timeStamp) model.timeStamp = +data.timeStamp;
        if (data.minuteDuration) model.minuteDuration = +data.minuteDuration;
        if (data.isBlocked) model.isBlocked = +data.isBlocked;

        return model.save();
    };
    AgentAccountAgencyCounselingTimesSlot.deleteAgentAccountAgencyCounselingTimesSlot = (where) => {
        return AgentAccountAgencyCounselingTimesSlot.destroy({ where });
    };
    return AgentAccountAgencyCounselingTimesSlot;
};

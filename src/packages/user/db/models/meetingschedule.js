'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class MeetingSchedule extends Model {
        static associate(models) {
            MeetingSchedule.belongsTo(models.AgentAccountAgency, {
                as: 'agentAccountAgency'
            });
            MeetingSchedule.belongsTo(models.PartnerAccountAgency, {
                as: 'partnerAccountAgency'
            });
        }
    }
    MeetingSchedule.init(
        {
            agentAccountAgencyId: DataTypes.INTEGER,
            partnerAccountAgencyId: DataTypes.INTEGER,
            type: DataTypes.STRING,
            startTime: DataTypes.DATE,
            timeStamp: DataTypes.INTEGER,
            minuteDuration: DataTypes.INTEGER,
            prepMinuteDuration: DataTypes.INTEGER,
            reviewMinuteDuration: DataTypes.INTEGER,
            status: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'MeetingSchedule'
        }
    );
    MeetingSchedule.getMeetingScheduleById = (id, include = null) => {
        return MeetingSchedule.findByPk(id, { include });
    };
    MeetingSchedule.getMeetingSchedule = (query) => {
        return MeetingSchedule.findOne(query);
    };
    MeetingSchedule.getMeetingSchedules = (query) => {
        return MeetingSchedule.findAndCountAll(query);
    };
    MeetingSchedule.createMeetingSchedule = (data) => {
        const model = {};
        if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
        if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
        if (data.type) model.type = data.type;
        if (data.startTime) model.startTime = data.startTime;
        if (data.timeStamp) model.timeStamp = +data.timeStamp;
        if (data.minuteDuration) model.minuteDuration = +data.minuteDuration;
        if (data.prepMinuteDuration) model.prepMinuteDuration = +data.prepMinuteDuration;
        if (data.reviewMinuteDuration) model.reviewMinuteDuration = +data.reviewMinuteDuration;
        if (data.status) model.status = data.status;

        return MeetingSchedule.create(model);
    };
    MeetingSchedule.updateMeetingSchedule = (model, data) => {
        if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
        if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
        if (data.type) model.type = data.type;
        if (data.startTime) model.startTime = data.startTime;
        if (data.timeStamp) model.timeStamp = +data.timeStamp;
        if (data.minuteDuration) model.minuteDuration = +data.minuteDuration;
        if (data.prepMinuteDuration) model.prepMinuteDuration = +data.prepMinuteDuration;
        if (data.reviewMinuteDuration) model.reviewMinuteDuration = +data.reviewMinuteDuration;
        if (data.status) model.status = data.status;

        return model.save();
    };
    MeetingSchedule.deleteMeetingSchedule = (where) => {
        return MeetingSchedule.destroy({ where });
    };
    return MeetingSchedule;
};

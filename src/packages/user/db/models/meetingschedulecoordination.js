'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class MeetingScheduleCoordination extends Model {
        static associate(models) {
            MeetingScheduleCoordination.belongsTo(models.MeetingSchedule, {
                as: 'meetingSchedule'
            });
        }
    }
    MeetingScheduleCoordination.init(
        {
            meetingScheduleId: DataTypes.INTEGER,
            party: DataTypes.STRING,
            startTime: DataTypes.DATE,
            timeStamp: DataTypes.INTEGER,
            remarks: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'MeetingScheduleCoordination'
        }
    );
    MeetingScheduleCoordination.getMeetingScheduleCoordinationById = (id, include = null) => {
        return MeetingScheduleCoordination.findByPk(id, { include });
    };
    MeetingScheduleCoordination.getMeetingScheduleCoordination = (query) => {
        return MeetingScheduleCoordination.findOne(query);
    };
    MeetingScheduleCoordination.getMeetingScheduleCoordinations = (query) => {
        return MeetingScheduleCoordination.findAndCountAll(query);
    };
    MeetingScheduleCoordination.createMeetingScheduleCoordination = (data) => {
        const model = {};
        if (data.meetingScheduleId) model.meetingScheduleId = +data.meetingScheduleId;
        if (data.party) model.party = data.party;
        if (data.startTime) model.startTime = data.startTime;
        if (data.timeStamp) model.timeStamp = +data.timeStamp;
        if (data.remarks) model.remarks = data.remarks;

        return MeetingScheduleCoordination.create(model);
    };
    MeetingScheduleCoordination.updateMeetingScheduleCoordination = (model, data) => {
        if (data.meetingScheduleId) model.meetingScheduleId = +data.meetingScheduleId;
        if (data.party) model.party = data.party;
        if (data.startTime) model.startTime = data.startTime;
        if (data.timeStamp) model.timeStamp = +data.timeStamp;
        if (data.remarks) model.remarks = data.remarks;

        return model.save();
    };
    MeetingScheduleCoordination.deleteMeetingScheduleCoordination = (where) => {
        return MeetingScheduleCoordination.destroy({ where });
    };
    return MeetingScheduleCoordination;
};

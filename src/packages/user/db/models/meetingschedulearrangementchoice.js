'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class MeetingScheduleArrangementChoice extends Model {
        static associate(models) {
            MeetingScheduleArrangementChoice.belongsTo(models.MeetingScheduleArrangement, {
                as: 'meetingScheduleArrangement'
            });
        }
    }
    MeetingScheduleArrangementChoice.init(
        {
            meetingScheduleArrangementId: DataTypes.INTEGER,
            party: DataTypes.STRING,
            startTime: DataTypes.DATE,
            timeStamp: DataTypes.INTEGER,
            remarks: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'MeetingScheduleArrangementChoice'
        }
    );
    MeetingScheduleArrangementChoice.getMeetingScheduleArrangementChoiceById = (id, include = null) => {
        return MeetingScheduleArrangementChoice.findByPk(id, { include });
    };
    MeetingScheduleArrangementChoice.getMeetingScheduleArrangementChoice = (query) => {
        return MeetingScheduleArrangementChoice.findOne(query);
    };
    MeetingScheduleArrangementChoice.getMeetingScheduleArrangementChoices = (query) => {
        return MeetingScheduleArrangementChoice.findAndCountAll(query);
    };
    MeetingScheduleArrangementChoice.createMeetingScheduleArrangementChoice = (data) => {
        const model = {};
        if (data.meetingScheduleArrangementId) model.meetingScheduleArrangementId = +data.meetingScheduleArrangementId;
        if (data.party) model.party = data.party;
        if (data.startTime) model.startTime = data.startTime;
        if (data.timeStamp) model.timeStamp = +data.timeStamp;
        if (data.remarks) model.remarks = data.remarks;

        return MeetingScheduleArrangementChoice.create(model);
    };
    MeetingScheduleArrangementChoice.updateMeetingScheduleArrangementChoice = (model, data) => {
        if (data.meetingScheduleArrangementId) model.meetingScheduleArrangementId = +data.meetingScheduleArrangementId;
        if (data.party) model.party = data.party;
        if (data.startTime) model.startTime = data.startTime;
        if (data.timeStamp) model.timeStamp = +data.timeStamp;
        if (data.remarks) model.remarks = data.remarks;

        return model.save();
    };
    MeetingScheduleArrangementChoice.deleteMeetingScheduleArrangementChoice = (where) => {
        return MeetingScheduleArrangementChoice.destroy({ where });
    };
    return MeetingScheduleArrangementChoice;
};

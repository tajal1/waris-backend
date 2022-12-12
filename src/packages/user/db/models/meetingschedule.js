'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class MeetingSchedule extends Model {
        static associate(models) {
            MeetingSchedule.hasMany(models.MeetingScheduleCoordination, {
                as: 'meetingScheduleCoordinations',
                sourceKey: 'id',
                foreignKey: 'meetingScheduleId'
            });
            MeetingSchedule.belongsTo(models.AgentAccountAgency, {
                as: 'agentAccountAgency'
            });
            MeetingSchedule.belongsTo(models.PartnerAccountAgency, {
                as: 'partnerAccountAgency'
            });
            MeetingSchedule.belongsTo(models.AgencyClient, {
                as: 'agencyClient'
            });
        }
    }
    MeetingSchedule.init(
        {
            agentAccountAgencyId: DataTypes.INTEGER,
            partnerAccountAgencyId: DataTypes.INTEGER,
            agencyClientId: DataTypes.INTEGER,
            agencyId: DataTypes.INTEGER,
            jobId: DataTypes.INTEGER,
            jobProgressID: DataTypes.INTEGER,
            meetingUId: DataTypes.STRING,
            type: DataTypes.STRING,
            format: DataTypes.STRING,
            startTime: DataTypes.DATE,
            scheduleRangeStart: DataTypes.DATE,
            scheduleRangeEnd: DataTypes.DATE,
            timeStamp: DataTypes.INTEGER,
            minuteDuration: DataTypes.INTEGER,
            prepMinuteDuration: DataTypes.INTEGER,
            reviewMinuteDuration: DataTypes.INTEGER,
            status: DataTypes.STRING,
            publicAccessPassword: DataTypes.STRING,
            interviewInfo: DataTypes.STRING,
            clientContactName: DataTypes.STRING,
            emergencyContactDetails: DataTypes.STRING,
            remarks: DataTypes.STRING,
            clientCoordinationStatus: DataTypes.STRING,
            partnerCoordinationStatus: DataTypes.STRING,
            clientDeclineReason: DataTypes.STRING,
            partnerDeclineReason: DataTypes.STRING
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
        if (data.agencyClientId) model.agencyClientId = +data.agencyClientId;
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.jobId) model.jobId = +data.jobId;
        if (data.jobProgressID) model.jobProgressID = +data.jobProgressID;
        if (data.meetingUId) model.meetingUId = data.meetingUId;
        if (data.type) model.type = data.type;
        if (data.format) model.format = data.format;
        if (data.scheduleRangeStart) model.scheduleRangeStart = data.scheduleRangeStart;
        if (data.scheduleRangeEnd) model.scheduleRangeEnd = data.scheduleRangeEnd;
        if (data.startTime) model.startTime = data.startTime;
        if (data.timeStamp) model.timeStamp = +data.timeStamp;
        if (data.minuteDuration) model.minuteDuration = +data.minuteDuration;
        if (data.prepMinuteDuration) model.prepMinuteDuration = +data.prepMinuteDuration;
        if (data.reviewMinuteDuration) model.reviewMinuteDuration = +data.reviewMinuteDuration;
        if (data.status) model.status = data.status;
        if (data.publicAccessPassword) model.publicAccessPassword = data.publicAccessPassword;
        if (data.interviewInfo) model.interviewInfo = data.interviewInfo;
        if (data.clientContactName) model.clientContactName = data.clientContactName;
        if (data.emergencyContactDetails) model.emergencyContactDetails = data.emergencyContactDetails;
        if (data.remarks) model.remarks = data.remarks;
        if (data.clientCoordinationStatus) model.clientCoordinationStatus = data.clientCoordinationStatus;
        if (data.partnerCoordinationStatus) model.partnerCoordinationStatus = data.partnerCoordinationStatus;
        if (data.clientDeclineReason) model.clientDeclineReason = data.clientDeclineReason;
        if (data.partnerDeclineReason) model.partnerDeclineReason = data.partnerDeclineReason;

        return MeetingSchedule.create(model);
    };
    MeetingSchedule.updateMeetingSchedule = (model, data) => {
        if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
        if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
        if (data.agencyClientId) model.agencyClientId = +data.agencyClientId;
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.jobId) model.jobId = +data.jobId;
        if (data.jobProgressID) model.jobProgressID = +data.jobProgressID;
        if (data.meetingUId) model.meetingUId = data.meetingUId;
        if (data.type) model.type = data.type;
        if (data.format) model.format = data.format;
        if (data.scheduleRangeStart) model.scheduleRangeStart = data.scheduleRangeStart;
        if (data.scheduleRangeEnd) model.scheduleRangeEnd = data.scheduleRangeEnd;
        if (data.startTime) model.startTime = data.startTime;
        if (data.timeStamp) model.timeStamp = +data.timeStamp;
        if (data.minuteDuration) model.minuteDuration = +data.minuteDuration;
        if (data.prepMinuteDuration) model.prepMinuteDuration = +data.prepMinuteDuration;
        if (data.reviewMinuteDuration) model.reviewMinuteDuration = +data.reviewMinuteDuration;
        if (data.status) model.status = data.status;
        if (data.publicAccessPassword) model.publicAccessPassword = data.publicAccessPassword;
        if (data.interviewInfo) model.interviewInfo = data.interviewInfo;
        if (data.clientContactName) model.clientContactName = data.clientContactName;
        if (data.emergencyContactDetails) model.emergencyContactDetails = data.emergencyContactDetails;
        if (data.remarks) model.remarks = data.remarks;
        if (data.clientCoordinationStatus) model.clientCoordinationStatus = data.clientCoordinationStatus;
        if (data.partnerCoordinationStatus) model.partnerCoordinationStatus = data.partnerCoordinationStatus;
        if (data.clientDeclineReason) model.clientDeclineReason = data.clientDeclineReason;
        if (data.partnerDeclineReason) model.partnerDeclineReason = data.partnerDeclineReason;

        return model.save();
    };
    MeetingSchedule.deleteMeetingSchedule = (where) => {
        return MeetingSchedule.destroy({ where });
    };
    return MeetingSchedule;
};

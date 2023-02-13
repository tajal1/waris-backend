'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    agentAccountAgencyId: DataTypes.INTEGER,
    partnerAccountAgencyId: DataTypes.INTEGER,
    agencyClientId: DataTypes.INTEGER,
    agencyId: DataTypes.INTEGER,
    jobId: DataTypes.STRING,
    jobProgressID: DataTypes.INTEGER,
    meetingUId: DataTypes.STRING,
    type: DataTypes.ENUM('counseling', 'interview'),
    format: DataTypes.ENUM('online', 'physical'),
    scheduleRangeStart: DataTypes.DATE,
    scheduleRangeEnd: DataTypes.DATE,
    startTime: DataTypes.DATE,
    minuteDuration: DataTypes.INTEGER,
    prepMinuteDuration: DataTypes.INTEGER,
    reviewMinuteDuration: DataTypes.INTEGER,
    isAgentAppearing: DataTypes.BOOLEAN,
    status: DataTypes.ENUM('partnerConfirming', 'interviewOk', 'coordinating', 'scheduled', 'done', 'canceled'),
    partnerStatus: DataTypes.ENUM(
        'intentionConfirming',
        'interviewOk',
        'interviewDeclined',
        'waitingForTimeSlot',
        'timeSlotSet',
        'confirmed',
        'canceled',
        'done'
    ),
    partnerDeclineReason: DataTypes.STRING,
    clientStatus: DataTypes.ENUM('waitingForTimeSlot', 'timeSlotSet', 'confirmed', 'canceled', 'done'),
    clientDeclineReason: DataTypes.STRING,
    publicAccessPassword: DataTypes.STRING,
    interviewInfo: DataTypes.TEXT,
    clientContactName: DataTypes.STRING,
    emergencyContactDetails: DataTypes.TEXT,
    remarks: DataTypes.TEXT
};

module.exports = (sequelize: any, DataTypes: any) => {
    class MeetingSchedule extends Model {
        static associate(models: any) {
            MeetingSchedule.hasMany(models.MeetingScheduleCoordination, {
                as: 'meetingScheduleCoordinations',
                sourceKey: 'id',
                foreignKey: 'meetingScheduleId'
            });
            MeetingSchedule.belongsTo(models.AgencyClient, {
                as: 'agencyClient'
            });
            MeetingSchedule.belongsTo(models.AgentAccountAgency, {
                as: 'agentAccountAgency'
            });
            MeetingSchedule.belongsTo(models.PartnerAccountAgency, {
                as: 'partnerAccountAgency'
            });
        }

        public static getModelById(id: number, include?: any) {
            return MeetingSchedule.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return MeetingSchedule.findOne(query);
        }

        public static getModelCollection(query: any) {
            return MeetingSchedule.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
            if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
            if (data.agencyClientId) model.agencyClientId = +data.agencyClientId;
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.jobId) model.jobId = data.jobId;
            if (data.jobProgressID) model.jobProgressID = +data.jobProgressID;
            if (data.meetingUId) model.meetingUId = data.meetingUId;
            if (data.type) model.type = data.type;
            if (data.format) model.format = data.format;
            if (data.scheduleRangeStart) model.scheduleRangeStart = data.scheduleRangeStart;
            if (data.scheduleRangeEnd) model.scheduleRangeEnd = data.scheduleRangeEnd;
            if (data.startTime) model.startTime = data.startTime;
            if (data.minuteDuration) model.minuteDuration = +data.minuteDuration;
            if (data.prepMinuteDuration) model.prepMinuteDuration = +data.prepMinuteDuration;
            if (data.reviewMinuteDuration) model.reviewMinuteDuration = +data.reviewMinuteDuration;
            if ('isAgentAppearing' in data) model.isAgentAppearing = data.isAgentAppearing;
            if (data.status) model.status = data.status;
            if (data.partnerStatus) model.partnerStatus = data.partnerStatus;
            if (data.partnerDeclineReason) model.partnerDeclineReason = data.partnerDeclineReason;
            if (data.clientStatus) model.clientStatus = data.clientStatus;
            if (data.clientDeclineReason) model.clientDeclineReason = data.clientDeclineReason;
            if (data.publicAccessPassword) model.publicAccessPassword = data.publicAccessPassword;
            if (data.interviewInfo) model.interviewInfo = data.interviewInfo;
            if (data.clientContactName) model.clientContactName = data.clientContactName;
            if (data.emergencyContactDetails) model.emergencyContactDetails = data.emergencyContactDetails;
            if (data.remarks) model.remarks = data.remarks;

            return MeetingSchedule.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
            if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
            if (data.agencyClientId) model.agencyClientId = +data.agencyClientId;
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.jobId) model.jobId = data.jobId;
            if (data.jobProgressID) model.jobProgressID = +data.jobProgressID;
            if (data.meetingUId) model.meetingUId = data.meetingUId;
            if (data.type) model.type = data.type;
            if (data.format) model.format = data.format;
            if (data.scheduleRangeStart) model.scheduleRangeStart = data.scheduleRangeStart;
            if (data.scheduleRangeEnd) model.scheduleRangeEnd = data.scheduleRangeEnd;
            if (data.startTime) model.startTime = data.startTime;
            if (data.minuteDuration) model.minuteDuration = +data.minuteDuration;
            if (data.prepMinuteDuration) model.prepMinuteDuration = +data.prepMinuteDuration;
            if (data.reviewMinuteDuration) model.reviewMinuteDuration = +data.reviewMinuteDuration;
            if ('isAgentAppearing' in data) model.isAgentAppearing = data.isAgentAppearing;
            if (data.status) model.status = data.status;
            if (data.partnerStatus) model.partnerStatus = data.partnerStatus;
            if (data.partnerDeclineReason) model.partnerDeclineReason = data.partnerDeclineReason;
            if (data.clientStatus) model.clientStatus = data.clientStatus;
            if (data.clientDeclineReason) model.clientDeclineReason = data.clientDeclineReason;
            if (data.publicAccessPassword) model.publicAccessPassword = data.publicAccessPassword;
            if (data.interviewInfo) model.interviewInfo = data.interviewInfo;
            if (data.clientContactName) model.clientContactName = data.clientContactName;
            if (data.emergencyContactDetails) model.emergencyContactDetails = data.emergencyContactDetails;
            if (data.remarks) model.remarks = data.remarks;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return MeetingSchedule.destroy({ where, transaction });
        }
    }
    MeetingSchedule.init(Attributes, {
        sequelize,
        modelName: 'MeetingSchedule'
    });
    return MeetingSchedule;
};

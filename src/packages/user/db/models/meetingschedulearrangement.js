'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class MeetingScheduleArrangement extends Model {
        static associate(models) {
            MeetingScheduleArrangement.hasMany(models.MeetingScheduleArrangementChoice, {
                as: 'meetingScheduleArrangementChoices',
                sourceKey: 'id',
                foreignKey: 'meetingScheduleArrangementId'
            });
            MeetingScheduleArrangement.belongsTo(models.AgentAccountAgency, {
                as: 'agentAccountAgency'
            });
            MeetingScheduleArrangement.belongsTo(models.PartnerAccountAgency, {
                as: 'partnerAccountAgency'
            });
        }
    }
    MeetingScheduleArrangement.init(
        {
            agentAccountAgencyId: DataTypes.INTEGER,
            partnerAccountAgencyId: DataTypes.INTEGER,
            type: DataTypes.STRING,
            minuteDuration: DataTypes.INTEGER,
            isConfirmed: DataTypes.INTEGER
        },
        {
            sequelize,
            modelName: 'MeetingScheduleArrangement'
        }
    );
    MeetingScheduleArrangement.getMeetingScheduleArrangementById = (id, include = null) => {
        return MeetingScheduleArrangement.findByPk(id, { include });
    };
    MeetingScheduleArrangement.getMeetingScheduleArrangement = (query) => {
        return MeetingScheduleArrangement.findOne(query);
    };
    MeetingScheduleArrangement.getMeetingScheduleArrangements = (query) => {
        return MeetingScheduleArrangement.findAndCountAll(query);
    };
    MeetingScheduleArrangement.createMeetingScheduleArrangement = (data) => {
        const model = {};
        if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
        if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
        if (data.type) model.type = data.type;
        if (data.minuteDuration) model.minuteDuration = +data.minuteDuration;
        if (data.isConfirmed) model.isConfirmed = +data.isConfirmed;

        return MeetingScheduleArrangement.create(model);
    };
    MeetingScheduleArrangement.updateMeetingScheduleArrangement = (model, data) => {
        if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
        if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
        if (data.type) model.type = data.type;
        if (data.minuteDuration) model.minuteDuration = +data.minuteDuration;
        if (data.isConfirmed) model.isConfirmed = +data.isConfirmed;

        return model.save();
    };
    MeetingScheduleArrangement.deleteMeetingScheduleArrangement = (where) => {
        return MeetingScheduleArrangement.destroy({ where });
    };
    return MeetingScheduleArrangement;
};

/*
{
    "attributes": [
        {
            "Service": "User",
            "column": "agentAccountAgencyId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "AgentAccountAgencies",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "partnerAccountAgencyId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "PartnerAccountAgencies",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "agencyClientId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "AgencyClients",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "agencyId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "jobId",
            "type": "VARCHAR",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "jobProgressID",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "meetingUId",
            "type": "VARCHAR",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "type",
            "type": "ENUM",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": [
                "counseling",
                "interview"
            ],
            "default": "",
            "validations": {
                "typeError": "MIXED",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "format",
            "type": "ENUM",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": [
                "online",
                "physical"
            ],
            "default": "",
            "validations": {
                "typeError": "MIXED",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "scheduleRangeStart",
            "type": "DATETIME",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {},
            "allowNull": true
        },
        {
            "Service": "User",
            "column": "scheduleRangeEnd",
            "type": "DATETIME",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {},
            "allowNull": true
        },
        {
            "Service": "User",
            "column": "startTime",
            "type": "DATETIME",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {},
            "allowNull": true
        },
        {
            "Service": "User",
            "column": "minuteDuration",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "prepMinuteDuration",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "reviewMinuteDuration",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "isAgentAppearing",
            "type": "TINYINT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "FALSE",
            "validations": {},
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "status",
            "type": "ENUM",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": [
                "partnerConfirming",
                "interviewOk",
                "coordinating",
                "scheduled",
                "done",
                "canceled"
            ],
            "default": "",
            "validations": {
                "typeError": "MIXED",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "partnerStatus",
            "type": "ENUM",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": [
                "intentionConfirming",
                "interviewOk",
                "interviewDeclined",
                "waitingForTimeSlot",
                "timeSlotSet",
                "confirmed",
                "canceled",
                "done"
            ],
            "default": "",
            "validations": {
                "typeError": "MIXED",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "partnerDeclineReason",
            "type": "VARCHAR",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {},
            "allowNull": true
        },
        {
            "Service": "User",
            "column": "clientStatus",
            "type": "ENUM",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": [
                "waitingForTimeSlot",
                "timeSlotSet",
                "confirmed",
                "canceled",
                "done"
            ],
            "default": "",
            "validations": {
                "typeError": "MIXED",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "clientDeclineReason",
            "type": "VARCHAR",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {},
            "allowNull": true
        },
        {
            "Service": "User",
            "column": "publicAccessPassword",
            "type": "VARCHAR",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "required": "REQUIRED",
                "max": 20
            },
            "allowNull": true
        },
        {
            "Service": "User",
            "column": "interviewInfo",
            "type": "TEXT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {},
            "allowNull": true
        },
        {
            "Service": "User",
            "column": "clientContactName",
            "type": "VARCHAR",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {},
            "allowNull": true
        },
        {
            "Service": "User",
            "column": "emergencyContactDetails",
            "type": "TEXT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {},
            "allowNull": true
        },
        {
            "Service": "User",
            "column": "remarks",
            "type": "TEXT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {},
            "allowNull": true
        }
    ],
    "associations": [
        {
            "method": "hasMany",
            "associatedModel": "MeetingScheduleCoordinations",
            "foreign_key": "meetingScheduleId",
            "source_key": "id",
            "as": "meetingScheduleCoordinations"
        },
        {
            "method": "belongsTo",
            "associatedModel": "AgentAccountAgencies",
            "foreignKey": "agentAccountAgencyId",
            "sourceKey": "id",
            "as": "agentAccountAgency"
        },
        {
            "method": "belongsTo",
            "associatedModel": "PartnerAccountAgencies",
            "foreignKey": "partnerAccountAgencyId",
            "sourceKey": "id",
            "as": "partnerAccountAgency"
        },
        {
            "method": "belongsTo",
            "associatedModel": "AgencyClients",
            "foreignKey": "agencyClientId",
            "sourceKey": "id",
            "as": "agencyClient"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/meeting_schedules/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/meeting_schedules/:id"
        },
        {
            "method": "createModel",
            "url": "/api/meeting_schedules"
        },
        {
            "method": "patchModel",
            "url": "/api/meeting_schedules/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/meeting_schedules/:id"
        },
        {
            "method": "getModels",
            "url": "/api/meeting_schedules"
        }
    ],
    "name": "MeetingSchedules"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('MeetingSchedules', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            agentAccountAgencyId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'AgentAccountAgencies',
                    key: 'id'
                }
            },
            partnerAccountAgencyId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'PartnerAccountAgencies',
                    key: 'id'
                }
            },
            agencyClientId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'AgencyClients',
                    key: 'id'
                }
            },
            agencyId: { type: Sequelize.INTEGER, allowNull: false },
            jobId: { type: Sequelize.STRING, allowNull: false },
            jobProgressID: { type: Sequelize.INTEGER, allowNull: false },
            meetingUId: { type: Sequelize.STRING, allowNull: false },
            type: { type: Sequelize.ENUM('COUNSELING', 'INTERVIEW'), allowNull: false },
            format: { type: Sequelize.ENUM('ONLINE', 'PHYSICAL'), allowNull: false },
            scheduleRangeStart: { type: Sequelize.DATE, allowNull: true },
            scheduleRangeEnd: { type: Sequelize.DATE, allowNull: true },
            startTime: { type: Sequelize.DATE, allowNull: true },
            minuteDuration: { type: Sequelize.INTEGER, allowNull: false },
            prepMinuteDuration: { type: Sequelize.INTEGER, allowNull: false },
            reviewMinuteDuration: { type: Sequelize.INTEGER, allowNull: false },
            isAgentAppearing: { type: Sequelize.BOOLEAN, allowNull: false },
            status: {
                type: Sequelize.ENUM(
                    'PARTNERCONFIRMING',
                    'INTERVIEWOK',
                    'COORDINATING',
                    'SCHEDULED',
                    'DONE',
                    'CANCELED'
                ),
                allowNull: false
            },
            partnerStatus: {
                type: Sequelize.ENUM(
                    'INTENTIONCONFIRMING',
                    'INTERVIEWOK',
                    'INTERVIEWDECLINED',
                    'WAITINGFORTIMESLOT',
                    'TIMESLOTSET',
                    'CONFIRMED',
                    'CANCELED',
                    'DONE'
                ),
                allowNull: false
            },
            partnerDeclineReason: { type: Sequelize.STRING, allowNull: true },
            clientStatus: {
                type: Sequelize.ENUM('WAITINGFORTIMESLOT', 'TIMESLOTSET', 'CONFIRMED', 'CANCELED', 'DONE'),
                allowNull: false
            },
            clientDeclineReason: { type: Sequelize.STRING, allowNull: true },
            publicAccessPassword: { type: Sequelize.STRING, allowNull: true },
            interviewInfo: { type: Sequelize.TEXT, allowNull: true },
            clientContactName: { type: Sequelize.STRING, allowNull: true },
            emergencyContactDetails: { type: Sequelize.TEXT, allowNull: true },
            remarks: { type: Sequelize.TEXT, allowNull: true },
            createdAt: {
                allowNull: false,
                type: Sequelize.DATE,
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
            },
            updatedAt: {
                allowNull: false,
                type: Sequelize.DATE,
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
            }
        });
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.dropTable('MeetingSchedules');
    }
};

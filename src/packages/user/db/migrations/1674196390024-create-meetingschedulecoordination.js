/*
{
    "attributes": [
        {
            "Service": "User",
            "column": "meetingScheduleId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "MeetingSchedules",
            "onDelete": "CASCADE",
            "onUpdate": "CASCADE",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "typeError": "NUMBER",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "party",
            "type": "ENUM",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "onDelete": "",
            "onUpdate": "",
            "enumOrSetValues": [
                "agent",
                "partner",
                "client"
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
            "column": "startTime",
            "type": "DATETIME",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "onDelete": "",
            "onUpdate": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "typeError": "DATE",
                "required": "REQUIRED"
            },
            "allowNull": false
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
            "onDelete": "",
            "onUpdate": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "typeError": "STRING"
            },
            "allowNull": true
        }
    ],
    "associations": [
        {
            "method": "belongsTo",
            "associatedModel": "MeetingSchedules",
            "foreignKey": "meetingScheduleId",
            "sourceKey": "id",
            "as": "meetingSchedule"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/meeting_schedules/:meetingScheduleId/coordinations/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/meeting_schedules/:meetingScheduleId/coordinations/:id"
        },
        {
            "method": "createModel",
            "url": "/api/meeting_schedules/:meetingScheduleId/coordinations"
        },
        {
            "method": "patchModel",
            "url": "/api/meeting_schedules/:meetingScheduleId/coordinations/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/meeting_schedules/:meetingScheduleId/coordinations/:id"
        },
        {
            "method": "getModels",
            "url": "/api/meeting_schedules/:meetingScheduleId/coordinations"
        }
    ],
    "name": "MeetingScheduleCoordinations"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('MeetingScheduleCoordinations', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            meetingScheduleId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'MeetingSchedules',
                    key: 'id'
                },
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE'
            },
            party: { type: Sequelize.ENUM('agent', 'partner', 'client'), allowNull: false },
            startTime: { type: Sequelize.DATE, allowNull: false },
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
        await queryInterface.dropTable('MeetingScheduleCoordinations');
    }
};

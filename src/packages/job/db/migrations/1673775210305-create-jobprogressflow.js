/*
{
    "attributes": [
        {
            "Service": "Job",
            "column": "jobProgressId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "JobProgresses",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "Job",
            "column": "agencyJobActionSettingId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "AgencyJobActionSettings",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "Job",
            "column": "previousJobProgressFlowId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "JobProgressFlows",
            "enumOrSetValues": "",
            "default": "",
            "validations": {},
            "allowNull": true
        },
        {
            "Service": "Job",
            "column": "action",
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
            "Service": "Job",
            "column": "choices",
            "type": "JSON",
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
            "Service": "Job",
            "column": "comments",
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
            "Service": "Job",
            "column": "createdAt",
            "type": "DATE",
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
            "Service": "Job",
            "column": "authorAccountAgencyId",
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
            "Service": "Job",
            "column": "updatedAt",
            "type": "DATE",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "typeError": "DATE",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "Job",
            "column": "lastUpdateUserId",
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
            "Service": "Job",
            "column": "lastUpdateUserGroup",
            "type": "ENUM",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": [
                "system",
                "agent",
                "partner"
            ],
            "default": "",
            "validations": {
                "typeError": "MIXED",
                "required": "REQUIRED"
            },
            "allowNull": false
        }
    ],
    "associations": [
        {
            "method": "hasOne",
            "associatedModel": "JobProgressFlows",
            "foreign_key": "previousJobProgressFlowId",
            "source_key": "id",
            "as": "nextJobProgressFlow"
        },
        {
            "method": "belongsTo",
            "associatedModel": "AgencyJobActionSettings",
            "foreignKey": "agencyJobActionSettingId",
            "sourceKey": "id",
            "as": "agencyJobActionSetting"
        },
        {
            "method": "belongsTo",
            "associatedModel": "JobProgresses",
            "foreignKey": "jobProgressId",
            "sourceKey": "id",
            "as": "jobProgress"
        },
        {
            "method": "belongsTo",
            "associatedModel": "JobProgressFlows",
            "foreignKey": "previousJobProgressFlowId",
            "sourceKey": "id",
            "as": "previousJobProgressFlow"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/job_progresses/:jobProgressId/flows/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/job_progresses/:jobProgressId/flows/:id"
        },
        {
            "method": "createModel",
            "url": "/api/job_progresses/:jobProgressId/flows"
        },
        {
            "method": "patchModel",
            "url": "/api/job_progresses/:jobProgressId/flows/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/job_progresses/:jobProgressId/flows/:id"
        },
        {
            "method": "getModels",
            "url": "/api/job_progresses/:jobProgressId/flows"
        }
    ],
    "name": "JobProgressFlows"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('JobProgressFlows', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            jobProgressId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'JobProgresses',
                    key: 'id'
                }
            },
            agencyJobActionSettingId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'AgencyJobActionSettings',
                    key: 'id'
                }
            },
            previousJobProgressFlowId: {
                type: Sequelize.INTEGER,
                allowNull: true,
                references: {
                    model: 'JobProgressFlows',
                    key: 'id'
                }
            },
            action: { type: Sequelize.STRING, allowNull: true },
            choices: { type: Sequelize.JSON, allowNull: true },
            comments: { type: Sequelize.TEXT, allowNull: true },
            createdAt: { type: Sequelize.DATE, allowNull: false },
            authorAccountAgencyId: { type: Sequelize.INTEGER, allowNull: false },
            updatedAt: { type: Sequelize.DATE, allowNull: false },
            lastUpdateUserId: { type: Sequelize.INTEGER, allowNull: false },
            lastUpdateUserGroup: { type: Sequelize.ENUM('SYSTEM', 'AGENT', 'PARTNER'), allowNull: false },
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
        await queryInterface.dropTable('JobProgressFlows');
    }
};

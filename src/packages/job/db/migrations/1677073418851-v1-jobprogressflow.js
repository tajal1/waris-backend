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
            "Service": "Job",
            "column": "agencyJobActionSettingId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "AgencyJobActionSettings",
            "onDelete": "RESTRICT",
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
            "Service": "Job",
            "column": "previousJobProgressFlowId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "JobProgressFlows",
            "onDelete": "CASCADE",
            "onUpdate": "CASCADE",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "typeError": "NUMBER"
            },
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
            "onDelete": "",
            "onUpdate": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "typeError": "STRING"
            },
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
            "onDelete": "",
            "onUpdate": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "typeError": "MIXED"
            },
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
            "onDelete": "",
            "onUpdate": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "typeError": "STRING"
            },
            "allowNull": true
        },
        {
            "Service": "Job",
            "column": "authorAgentAccountAgencyId",
            "type": "INT",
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
                "typeError": "NUMBER"
            },
            "allowNull": true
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
            "onDelete": "",
            "onUpdate": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "typeError": "NUMBER",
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
            "onDelete": "",
            "onUpdate": "",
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

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn('JobProgressFlows', 'authorAgentAccountAgencyId', {
            type: Sequelize.INTEGER,
            allowNull: true
        });
        await queryInterface.removeColumn('JobProgressFlows', 'authorAccountAgencyId');
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn('JobProgressFlows', 'authorAgentAccountAgencyId');
        await queryInterface.addColumn('JobProgressFlows', 'authorAccountAgencyId', {
            type: Sequelize.INTEGER,
            allowNull: false
        });
    }
};

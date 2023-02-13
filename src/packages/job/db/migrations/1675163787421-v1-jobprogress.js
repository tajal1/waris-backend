/*
{
    "attributes": [
        {
            "Service": "Job",
            "column": "jobId",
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
                "typeError": "STRING",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "Job",
            "column": "quotationId",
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
            "column": "agencyId",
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
            "column": "agencyClientId",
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
            "column": "salesAgentAccountAgencyId",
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
            "column": "counselorAgentAccountAgencyId",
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
            "allowNull": true
        },
        {
            "Service": "Job",
            "column": "partnerAccountAgencyId",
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
            "column": "isRecommended",
            "type": "TINYINT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "onDelete": "",
            "onUpdate": "",
            "enumOrSetValues": "",
            "default": "FALSE",
            "validations": {
                "typeError": "BOOLEAN",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "Job",
            "column": "latestJobProgressFlowId",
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
        }
    ],
    "associations": [
        {
            "method": "hasMany",
            "associatedModel": "JobProgressFlows",
            "foreign_key": "jobProgressId",
            "source_key": "id",
            "as": "jobProgressFlows"
        },
        {
            "method": "hasMany",
            "associatedModel": "Contracts",
            "foreign_key": "jobProgressId",
            "source_key": "id",
            "as": "contracts"
        },
        {
            "method": "hasMany",
            "associatedModel": "JobProgressEvaluations",
            "foreign_key": "jobProgressId",
            "source_key": "id",
            "as": "jobProgressEvaluations"
        },
        {
            "method": "hasMany",
            "associatedModel": "JobProgressMemos",
            "foreign_key": "jobProgressId",
            "source_key": "id",
            "as": "jobProgressMemos"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/job_progresses/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/job_progresses/:id"
        },
        {
            "method": "createModel",
            "url": "/api/job_progresses"
        },
        {
            "method": "patchModel",
            "url": "/api/job_progresses/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/job_progresses/:id"
        },
        {
            "method": "getModels",
            "url": "/api/job_progresses"
        }
    ],
    "name": "JobProgresses"
}
*/
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn('JobProgresses', 'salesAgentAccountAgencyId', {
            type: Sequelize.INTEGER,
            allowNull: false
        });
        await queryInterface.addColumn('JobProgresses', 'counselorAgentAccountAgencyId', {
            type: Sequelize.INTEGER,
            allowNull: true
        });
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn('JobProgresses', 'salesAgentAccountAgencyId');
        await queryInterface.removeColumn('JobProgresses', 'counselorAgentAccountAgencyId');
    }
};

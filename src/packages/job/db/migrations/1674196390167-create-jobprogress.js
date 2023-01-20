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
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('JobProgresses', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            jobId: { type: Sequelize.STRING, allowNull: false },
            quotationId: { type: Sequelize.INTEGER, allowNull: true },
            agencyId: { type: Sequelize.INTEGER, allowNull: false },
            agencyClientId: { type: Sequelize.INTEGER, allowNull: false },
            partnerAccountAgencyId: { type: Sequelize.INTEGER, allowNull: false },
            isRecommended: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
            latestJobProgressFlowId: { type: Sequelize.INTEGER, allowNull: true },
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
        await queryInterface.dropTable('JobProgresses');
    }
};

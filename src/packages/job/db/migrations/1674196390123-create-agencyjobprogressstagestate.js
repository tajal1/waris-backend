/*
{
    "attributes": [
        {
            "Service": "Job",
            "column": "agencyJobProgressStageId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "AgencyJobProgressStages",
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
            "column": "name",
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
            "column": "tag",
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
            "column": "notation",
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
            "column": "description",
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
            "column": "isDefault",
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
            "default": "",
            "validations": {
                "typeError": "BOOLEAN",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "Job",
            "column": "isDeletable",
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
            "default": "",
            "validations": {
                "typeError": "BOOLEAN",
                "required": "REQUIRED"
            },
            "allowNull": false
        }
    ],
    "associations": [
        {
            "method": "hasOne",
            "associatedModel": "AgencyJobActionSettings",
            "foreign_key": "srcJobProgressStageStateId",
            "source_key": "id",
            "as": "agencyJobActionSettings"
        },
        {
            "method": "hasOne",
            "associatedModel": "AgencyJobActionSettingActionTransitions",
            "foreign_key": "destJobProgressStageStateId",
            "source_key": "id",
            "as": "agencyJobActionSettingActionTransitions"
        },
        {
            "method": "belongsTo",
            "associatedModel": "AgencyJobProgressStages",
            "foreignKey": "agencyJobProgressStageId",
            "sourceKey": "id",
            "as": "agencyJobProgressStage"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/agency_job_progress_stages/:agencyJobProgressStageId/states/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/agency_job_progress_stages/:agencyJobProgressStageId/states/:id"
        },
        {
            "method": "createModel",
            "url": "/api/agency_job_progress_stages/:agencyJobProgressStageId/states"
        },
        {
            "method": "patchModel",
            "url": "/api/agency_job_progress_stages/:agencyJobProgressStageId/states/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/agency_job_progress_stages/:agencyJobProgressStageId/states/:id"
        },
        {
            "method": "getModels",
            "url": "/api/agency_job_progress_stages/:agencyJobProgressStageId/states"
        }
    ],
    "name": "AgencyJobProgressStageStates"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('AgencyJobProgressStageStates', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            agencyJobProgressStageId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'AgencyJobProgressStages',
                    key: 'id'
                },
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE'
            },
            name: { type: Sequelize.STRING, allowNull: false },
            tag: { type: Sequelize.STRING, allowNull: false },
            notation: { type: Sequelize.STRING, allowNull: false },
            description: { type: Sequelize.TEXT, allowNull: true },
            isDefault: { type: Sequelize.BOOLEAN, allowNull: false },
            isDeletable: { type: Sequelize.BOOLEAN, allowNull: false },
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
        await queryInterface.dropTable('AgencyJobProgressStageStates');
    }
};

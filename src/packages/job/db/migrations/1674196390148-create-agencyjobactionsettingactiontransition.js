/*
{
    "attributes": [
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
            "column": "destJobProgressStageStateId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "AgencyJobProgressStageStates",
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
            "column": "comment",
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
            "column": "agencyMessageTemplateId",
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
        }
    ],
    "associations": [
        {
            "method": "belongsTo",
            "associatedModel": "AgencyJobActionSettings",
            "foreignKey": "agencyJobActionSettingId",
            "sourceKey": "id",
            "as": "agencyJobActionSetting"
        },
        {
            "method": "belongsTo",
            "associatedModel": "AgencyJobProgressStageStates",
            "foreignKey": "destJobProgressStageStateId",
            "sourceKey": "id",
            "as": "destJobProgressStageState"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/agency_job_action_settings/:agencyJobActionSettingId/action_transitions/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/agency_job_action_settings/:agencyJobActionSettingId/action_transitions/:id"
        },
        {
            "method": "createModel",
            "url": "/api/agency_job_action_settings/:agencyJobActionSettingId/action_transitions"
        },
        {
            "method": "patchModel",
            "url": "/api/agency_job_action_settings/:agencyJobActionSettingId/action_transitions/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/agency_job_action_settings/:agencyJobActionSettingId/action_transitions/:id"
        },
        {
            "method": "getModels",
            "url": "/api/agency_job_action_settings/:agencyJobActionSettingId/action_transitions"
        }
    ],
    "name": "AgencyJobActionSettingActionTransitions"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('AgencyJobActionSettingActionTransitions', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            agencyJobActionSettingId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'AgencyJobActionSettings',
                    key: 'id'
                },
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE'
            },
            name: { type: Sequelize.STRING, allowNull: false },
            destJobProgressStageStateId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'AgencyJobProgressStageStates',
                    key: 'id'
                },
                onDelete: 'RESTRICT',
                onUpdate: 'CASCADE'
            },
            choices: { type: Sequelize.JSON, allowNull: true },
            comment: { type: Sequelize.STRING, allowNull: true },
            agencyMessageTemplateId: { type: Sequelize.INTEGER, allowNull: false },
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
        await queryInterface.dropTable('AgencyJobActionSettingActionTransitions');
    }
};

/*
{
    "attributes": [
        {
            "Service": "Job",
            "column": "srcJobProgressStageStateId",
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
            "column": "agencyJobActionSettingGroupId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "AgencyJobActionSettingGroups",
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
            "column": "type",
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
                "execution",
                "time",
                "custom"
            ],
            "default": "",
            "validations": {
                "typeError": "MIXED",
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
            "column": "isNotCloseable",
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
        }
    ],
    "associations": [
        {
            "method": "hasMany",
            "associatedModel": "AgencyJobActionSettingPermissionAgencyRoles",
            "foreign_key": "agencyJobActionSettingId",
            "source_key": "id",
            "as": "agencyJobActionSettingPermissionAgencyRoles"
        },
        {
            "method": "hasMany",
            "associatedModel": "AgencyJobActionSettingActionTransitions",
            "foreign_key": "agencyJobActionSettingId",
            "source_key": "id",
            "as": "agencyJobActionSettingActionTransitions"
        },
        {
            "method": "hasMany",
            "associatedModel": "JobProgressFlows",
            "foreign_key": "agencyJobActionSettingId",
            "source_key": "id",
            "as": "jobProgressFlows"
        },
        {
            "method": "belongsTo",
            "associatedModel": "AgencyJobActionSettingGroups",
            "foreignKey": "agencyJobActionSettingGroupId",
            "sourceKey": "id",
            "as": "agencyJobActionSettingGroup"
        },
        {
            "method": "belongsTo",
            "associatedModel": "AgencyJobProgressStageStates",
            "foreignKey": "srcJobProgressStageStateId",
            "sourceKey": "id",
            "as": "srcJobProgressStageState"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/agency_job_action_settings/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/agency_job_action_settings/:id"
        },
        {
            "method": "createModel",
            "url": "/api/agency_job_action_settings"
        },
        {
            "method": "patchModel",
            "url": "/api/agency_job_action_settings/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/agency_job_action_settings/:id"
        },
        {
            "method": "getModels",
            "url": "/api/agency_job_action_settings"
        }
    ],
    "name": "AgencyJobActionSettings"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('AgencyJobActionSettings', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            srcJobProgressStageStateId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'AgencyJobProgressStageStates',
                    key: 'id'
                },
                onDelete: 'RESTRICT',
                onUpdate: 'CASCADE'
            },
            agencyJobActionSettingGroupId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'AgencyJobActionSettingGroups',
                    key: 'id'
                },
                onDelete: 'RESTRICT',
                onUpdate: 'CASCADE'
            },
            name: { type: Sequelize.STRING, allowNull: false },
            type: { type: Sequelize.ENUM('execution', 'time', 'custom'), allowNull: false },
            description: { type: Sequelize.TEXT, allowNull: true },
            isNotCloseable: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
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
        await queryInterface.dropTable('AgencyJobActionSettings');
    }
};

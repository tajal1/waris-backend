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
            "enumOrSetValues": "",
            "default": "",
            "validations": {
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
            "enumOrSetValues": "",
            "default": "",
            "validations": {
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
            "enumOrSetValues": "",
            "default": "",
            "validations": {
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
            "enumOrSetValues": "",
            "default": "",
            "validations": {},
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
            "enumOrSetValues": "",
            "default": "FALSE",
            "validations": {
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
                }
            },
            agencyJobActionSettingGroupId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'AgencyJobActionSettingGroups',
                    key: 'id'
                }
            },
            name: { type: Sequelize.STRING, allowNull: false },
            type: { type: Sequelize.ENUM('EXECUTION', 'TIME', 'CUSTOM'), allowNull: false },
            description: { type: Sequelize.TEXT, allowNull: true },
            isNotCloseable: { type: Sequelize.BOOLEAN, allowNull: false },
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

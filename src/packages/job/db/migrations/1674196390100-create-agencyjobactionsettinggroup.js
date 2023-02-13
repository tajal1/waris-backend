/*
{
    "attributes": [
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
        }
    ],
    "associations": [
        {
            "method": "hasOne",
            "associatedModel": "AgencyJobActionSettings",
            "foreign_key": "agencyJobActionSettingGroupId",
            "source_key": "id",
            "as": "agencyJobActionSetting"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/agency_job_action_setting_groups/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/agency_job_action_setting_groups/:id"
        },
        {
            "method": "createModel",
            "url": "/api/agency_job_action_setting_groups"
        },
        {
            "method": "patchModel",
            "url": "/api/agency_job_action_setting_groups/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/agency_job_action_setting_groups/:id"
        },
        {
            "method": "getModels",
            "url": "/api/agency_job_action_setting_groups"
        }
    ],
    "name": "AgencyJobActionSettingGroups"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('AgencyJobActionSettingGroups', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            agencyId: { type: Sequelize.INTEGER, allowNull: false },
            name: { type: Sequelize.STRING, allowNull: false },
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
        await queryInterface.dropTable('AgencyJobActionSettingGroups');
    }
};

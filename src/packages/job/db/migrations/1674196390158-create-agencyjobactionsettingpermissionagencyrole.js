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
            "column": "agencyRoleId",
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
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/agency_job_action_settings/:agencyJobActionSettingId/permission_agency_roles/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/agency_job_action_settings/:agencyJobActionSettingId/permission_agency_roles/:id"
        },
        {
            "method": "createModel",
            "url": "/api/agency_job_action_settings/:agencyJobActionSettingId/permission_agency_roles"
        },
        {
            "method": "patchModel",
            "url": "/api/agency_job_action_settings/:agencyJobActionSettingId/permission_agency_roles/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/agency_job_action_settings/:agencyJobActionSettingId/permission_agency_roles/:id"
        },
        {
            "method": "getModels",
            "url": "/api/agency_job_action_settings/:agencyJobActionSettingId/permission_agency_roles"
        }
    ],
    "name": "AgencyJobActionSettingPermissionAgencyRoles"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('AgencyJobActionSettingPermissionAgencyRoles', {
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
            agencyRoleId: { type: Sequelize.INTEGER, allowNull: false },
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
        await queryInterface.dropTable('AgencyJobActionSettingPermissionAgencyRoles');
    }
};

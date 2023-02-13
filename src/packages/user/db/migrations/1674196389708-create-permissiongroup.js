/*
{
    "attributes": [
        {
            "Service": "User",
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
            "Service": "User",
            "column": "group",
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
                "public",
                "master",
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
            "method": "hasMany",
            "associatedModel": "PermissionGroupTables",
            "foreign_key": "permissionGroupId",
            "source_key": "id",
            "as": "permissionGroupTables"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/permission_groups/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/permission_groups/:id"
        },
        {
            "method": "createModel",
            "url": "/api/permission_groups"
        },
        {
            "method": "patchModel",
            "url": "/api/permission_groups/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/permission_groups/:id"
        },
        {
            "method": "getModels",
            "url": "/api/permission_groups"
        }
    ],
    "name": "PermissionGroups"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('PermissionGroups', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            name: { type: Sequelize.STRING, allowNull: false },
            group: { type: Sequelize.ENUM('public', 'master', 'system', 'agent', 'partner'), allowNull: false },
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
        await queryInterface.dropTable('PermissionGroups');
    }
};

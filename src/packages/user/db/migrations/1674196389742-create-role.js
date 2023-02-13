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
        },
        {
            "Service": "User",
            "column": "tag",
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
                "default",
                "custom"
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
            "associatedModel": "PartnerAccountRoles",
            "foreign_key": "roleId",
            "source_key": "id",
            "as": "partnerAccountRoles"
        },
        {
            "method": "hasMany",
            "associatedModel": "RolePermissions",
            "foreign_key": "roleId",
            "source_key": "id",
            "as": "rolePermissions"
        },
        {
            "method": "hasMany",
            "associatedModel": "AgencyRolePermissions",
            "foreign_key": "roleId",
            "source_key": "id",
            "as": "agencyRolePermissions"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/roles/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/roles/:id"
        },
        {
            "method": "createModel",
            "url": "/api/roles"
        },
        {
            "method": "patchModel",
            "url": "/api/roles/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/roles/:id"
        },
        {
            "method": "getModels",
            "url": "/api/roles"
        }
    ],
    "name": "Roles"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('Roles', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            name: { type: Sequelize.STRING, allowNull: false },
            group: { type: Sequelize.ENUM('public', 'master', 'system', 'agent', 'partner'), allowNull: false },
            tag: { type: Sequelize.ENUM('default', 'custom'), allowNull: false },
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
        await queryInterface.dropTable('Roles');
    }
};

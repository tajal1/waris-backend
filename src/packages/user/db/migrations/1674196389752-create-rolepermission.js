/*
{
    "attributes": [
        {
            "Service": "User",
            "column": "roleId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "Roles",
            "onDelete": "CASCADE",
            "onUpdate": "CASCADE",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "typeError": "NUMBER"
            },
            "allowNull": true
        },
        {
            "Service": "User",
            "column": "resourceType",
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
                "api",
                "model",
                "file"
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
            "column": "resource",
            "type": "CHAR",
            "length": 64,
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
                "required": "REQUIRED",
                "max": 64
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "action",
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
                "read-write",
                "read",
                "write"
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
            "column": "attributes",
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
        }
    ],
    "associations": [
        {
            "method": "hasOne",
            "associatedModel": "AgencyRolePermissions",
            "foreign_key": "rolePermissionId",
            "source_key": "id",
            "as": "agencyRolePermissions"
        },
        {
            "method": "belongsTo",
            "associatedModel": "Roles",
            "foreignKey": "roleId",
            "sourceKey": "id",
            "as": "role"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/roles/:roleId/permissions/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/roles/:roleId/permissions/:id"
        },
        {
            "method": "createModel",
            "url": "/api/roles/:roleId/permissions"
        },
        {
            "method": "patchModel",
            "url": "/api/roles/:roleId/permissions/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/roles/:roleId/permissions/:id"
        },
        {
            "method": "getModels",
            "url": "/api/roles/:roleId/permissions"
        }
    ],
    "name": "RolePermissions"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('RolePermissions', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            roleId: {
                type: Sequelize.INTEGER,
                allowNull: true,
                references: {
                    model: 'Roles',
                    key: 'id'
                },
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE'
            },
            resourceType: { type: Sequelize.ENUM('api', 'model', 'file'), allowNull: false },
            resource: { type: Sequelize.STRING, allowNull: false },
            action: { type: Sequelize.ENUM('read-write', 'read', 'write'), allowNull: false },
            attributes: { type: Sequelize.JSON, allowNull: true },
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
        await queryInterface.dropTable('RolePermissions');
    }
};

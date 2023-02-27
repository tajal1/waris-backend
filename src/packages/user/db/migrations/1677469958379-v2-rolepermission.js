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
                "file",
                "page"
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
            "type": "VARCHAR",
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
                "r--",
                "-w-",
                "--x",
                "rw-",
                "-wx",
                "r-x",
                "rwx"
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

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.changeColumn('RolePermissions', 'resource', { type: Sequelize.STRING, allowNull: false });
        await queryInterface.changeColumn('RolePermissions', 'action', {
            type: Sequelize.ENUM('r--', '-w-', '--x', 'rw-', '-wx', 'r-x', 'rwx'),
            allowNull: false
        });
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.changeColumn('RolePermissions', 'resource', { type: Sequelize.STRING, allowNull: false });
        await queryInterface.changeColumn('RolePermissions', 'action', {
            type: Sequelize.ENUM('read-write', 'read', 'write'),
            allowNull: false
        });
    }
};

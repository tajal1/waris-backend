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
            "enumOrSetValues": "",
            "default": "",
            "validations": {},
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
            "enumOrSetValues": "",
            "default": "",
            "validations": {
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
            "enumOrSetValues": [
                "all",
                "get",
                "post",
                "put",
                "patch",
                "delete"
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
            "enumOrSetValues": "",
            "default": "",
            "validations": {},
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
                }
            },
            resourceType: { type: Sequelize.ENUM('API', 'MODEL', 'FILE'), allowNull: false },
            resource: { type: Sequelize.STRING, allowNull: false },
            action: { type: Sequelize.ENUM('ALL', 'GET', 'POST', 'PUT', 'PATCH', 'DELETE'), allowNull: false },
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

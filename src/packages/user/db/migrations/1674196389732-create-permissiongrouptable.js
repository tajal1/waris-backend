/*
{
    "attributes": [
        {
            "Service": "User",
            "column": "permissionGroupId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "PermissionGroups",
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
            "Service": "User",
            "column": "permissionTableId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "PermissionTables",
            "onDelete": "CASCADE",
            "onUpdate": "CASCADE",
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
            "associatedModel": "PermissionGroups",
            "foreignKey": "permissionGroupId",
            "sourceKey": "id",
            "as": "permissionGroup"
        },
        {
            "method": "belongsTo",
            "associatedModel": "PermissionTables",
            "foreignKey": "permissionTableId",
            "sourceKey": "id",
            "as": "permissionTable"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/permission_groups/:permissionGroupId/tables/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/permission_groups/:permissionGroupId/tables/:id"
        },
        {
            "method": "createModel",
            "url": "/api/permission_groups/:permissionGroupId/tables"
        },
        {
            "method": "patchModel",
            "url": "/api/permission_groups/:permissionGroupId/tables/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/permission_groups/:permissionGroupId/tables/:id"
        },
        {
            "method": "getModels",
            "url": "/api/permission_groups/:permissionGroupId/tables"
        }
    ],
    "name": "PermissionGroupTables"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('PermissionGroupTables', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            permissionGroupId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'PermissionGroups',
                    key: 'id'
                },
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE'
            },
            permissionTableId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'PermissionTables',
                    key: 'id'
                },
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE'
            },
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
        await queryInterface.dropTable('PermissionGroupTables');
    }
};

/*
{
    "attributes": [
        {
            "Service": "User",
            "column": "agencyId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "Agencies",
            "onDelete": "RESTRICT",
            "onUpdate": "RESTRICT",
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
            "column": "rolePermissionId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": true,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "RolePermissions",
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
                "typeError": "NUMBER",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "isDisabled",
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
            "associatedModel": "AgentAccountAgencyRolePermissions",
            "foreign_key": "agencyRolePermissionId",
            "source_key": "id",
            "as": "agentAccountAgencyRolePermissions"
        },
        {
            "method": "belongsTo",
            "associatedModel": "Agencies",
            "foreignKey": "agencyId",
            "sourceKey": "id",
            "as": "agency"
        },
        {
            "method": "belongsTo",
            "associatedModel": "RolePermissions",
            "foreignKey": "rolePermissionId",
            "sourceKey": "id",
            "as": "rolePermission"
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
            "url": "/api/agencies/:agencyId/role_permissions/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/agencies/:agencyId/role_permissions/:id"
        },
        {
            "method": "createModel",
            "url": "/api/agencies/:agencyId/role_permissions"
        },
        {
            "method": "patchModel",
            "url": "/api/agencies/:agencyId/role_permissions/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/agencies/:agencyId/role_permissions/:id"
        },
        {
            "method": "getModels",
            "url": "/api/agencies/:agencyId/role_permissions"
        }
    ],
    "name": "AgencyRolePermissions"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('AgencyRolePermissions', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            agencyId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'Agencies',
                    key: 'id'
                },
                onDelete: 'RESTRICT',
                onUpdate: 'RESTRICT'
            },
            rolePermissionId: {
                type: Sequelize.INTEGER,
                unique: true,
                allowNull: true,
                references: {
                    model: 'RolePermissions',
                    key: 'id'
                },
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE'
            },
            roleId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'Roles',
                    key: 'id'
                },
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE'
            },
            isDisabled: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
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
        await queryInterface.dropTable('AgencyRolePermissions');
    }
};

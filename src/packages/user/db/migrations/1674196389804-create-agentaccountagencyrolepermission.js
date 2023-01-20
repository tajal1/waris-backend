/*
{
    "attributes": [
        {
            "Service": "User",
            "column": "agentAccountAgencyId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "AgentAccountAgencies",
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
            "column": "agencyRolePermissionId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "AgencyRolePermissions",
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
            "associatedModel": "AgencyRolePermissions",
            "foreignKey": "agencyRolePermissionId",
            "sourceKey": "id",
            "as": "agencyRolePermission"
        },
        {
            "method": "belongsTo",
            "associatedModel": "AgentAccountAgencies",
            "foreignKey": "agentAccountAgencyId",
            "sourceKey": "id",
            "as": "agentAccountAgency"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/agent_account_agencies/:agentAccountAgencyId/role_permissions/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/agent_account_agencies/:agentAccountAgencyId/role_permissions/:id"
        },
        {
            "method": "createModel",
            "url": "/api/agent_account_agencies/:agentAccountAgencyId/role_permissions"
        },
        {
            "method": "patchModel",
            "url": "/api/agent_account_agencies/:agentAccountAgencyId/role_permissions/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/agent_account_agencies/:agentAccountAgencyId/role_permissions/:id"
        },
        {
            "method": "getModels",
            "url": "/api/agent_account_agencies/:agentAccountAgencyId/role_permissions"
        }
    ],
    "name": "AgentAccountAgencyRolePermissions"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('AgentAccountAgencyRolePermissions', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            agentAccountAgencyId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'AgentAccountAgencies',
                    key: 'id'
                },
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE'
            },
            agencyRolePermissionId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'AgencyRolePermissions',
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
        await queryInterface.dropTable('AgentAccountAgencyRolePermissions');
    }
};

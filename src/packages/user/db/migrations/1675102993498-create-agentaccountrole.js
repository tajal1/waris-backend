/*
{
    "attributes": [
        {
            "Service": "User",
            "column": "agentAccountId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "AgentAccounts",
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
            "column": "roleId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "Roles",
            "onDelete": "RESTRICT",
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
            "associatedModel": "AgentAccounts",
            "foreignKey": "agentAccountId",
            "sourceKey": "id",
            "as": "agentAccount"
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
            "url": "/api/agent_accounts/:agentAccountId/roles/:roleId"
        },
        {
            "method": "updateModel",
            "url": "/api/agent_accounts/:agentAccountId/roles/:roleId"
        },
        {
            "method": "createModel",
            "url": "/api/agent_accounts/:agentAccountId/roles/:roleId"
        },
        {
            "method": "patchModel",
            "url": "/api/agent_accounts/:agentAccountId/roles/:roleId"
        },
        {
            "method": "deleteModel",
            "url": "/api/agent_accounts/:agentAccountId/roles/:roleId"
        },
        {
            "method": "getModels",
            "url": "/api/agent_accounts/:agentAccountId/roles"
        }
    ],
    "name": "AgentAccountRoles"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('AgentAccountRoles', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            agentAccountId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'AgentAccounts',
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
                onDelete: 'RESTRICT',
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
        await queryInterface.dropTable('AgentAccountRoles');
    }
};

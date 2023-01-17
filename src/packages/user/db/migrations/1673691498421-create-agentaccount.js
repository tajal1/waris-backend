/*
{
    "attributes": [
        {
            "Service": "User",
            "column": "agentId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "Agents",
            "enumOrSetValues": "",
            "default": "FALSE",
            "validations": {
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "password",
            "type": "TEXT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "required": "REQUIRED",
                "max": 20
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
            "enumOrSetValues": "",
            "default": "FALSE",
            "validations": {
                "required": "REQUIRED"
            },
            "allowNull": false
        }
    ],
    "associations": [
        {
            "method": "hasOne",
            "associatedModel": "AgentAccountAgencies",
            "foreign_key": "agentAccountId",
            "source_key": "id",
            "as": "agentAccountAgency"
        },
        {
            "method": "hasOne",
            "associatedModel": "AgentAccountProfiles",
            "foreign_key": "agentAccountId",
            "source_key": "id",
            "as": "agentAccountProfile"
        },
        {
            "method": "belongsTo",
            "associatedModel": "Agents",
            "foreignKey": "agentId",
            "sourceKey": "id",
            "as": "agent"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/agents/:agentId/accounts/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/agents/:agentId/accounts/:id"
        },
        {
            "method": "createModel",
            "url": "/api/agents/:agentId/accounts"
        },
        {
            "method": "patchModel",
            "url": "/api/agents/:agentId/accounts/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/agents/:agentId/accounts/:id"
        },
        {
            "method": "getModels",
            "url": "/api/agents/:agentId/accounts"
        }
    ],
    "name": "AgentAccounts"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('AgentAccounts', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            agentId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'Agents',
                    key: 'id'
                }
            },
            password: { type: Sequelize.TEXT, allowNull: false },
            isDisabled: { type: Sequelize.BOOLEAN, allowNull: false },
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
        await queryInterface.dropTable('AgentAccounts');
    }
};

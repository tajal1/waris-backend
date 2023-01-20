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
            "onDelete": "RESTRICT",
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
                "required": "REQUIRED",
                "max": 15
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "profileImageURL",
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
                "required": "REQUIRED",
                "max": 50
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "salesforceId",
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
                "max": 50
            },
            "allowNull": true
        },
        {
            "Service": "User",
            "column": "agentUID",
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
        }
    ],
    "associations": [
        {
            "method": "hasMany",
            "associatedModel": "AgentAccountProfileSharings",
            "foreign_key": "agentAccountProfileId",
            "source_key": "id",
            "as": "agentAccountProfileSharings"
        },
        {
            "method": "hasMany",
            "associatedModel": "AgentAccountProfileSharings",
            "foreign_key": "sharedAgentAccountProfileId",
            "source_key": "id",
            "as": "sharedWithAgentAccountProfiles"
        },
        {
            "method": "belongsTo",
            "associatedModel": "AgentAccounts",
            "foreignKey": "agentAccountId",
            "sourceKey": "id",
            "as": "agentAccount"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/agent_accounts/:agentAccountId/profiles/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/agent_accounts/:agentAccountId/profiles/:id"
        },
        {
            "method": "createModel",
            "url": "/api/agent_accounts/:agentAccountId/profiles"
        },
        {
            "method": "patchModel",
            "url": "/api/agent_accounts/:agentAccountId/profiles/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/agent_accounts/:agentAccountId/profiles/:id"
        },
        {
            "method": "getModels",
            "url": "/api/agent_accounts/:agentAccountId/profiles"
        }
    ],
    "name": "AgentAccountProfiles"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('AgentAccountProfiles', {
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
                onDelete: 'RESTRICT',
                onUpdate: 'CASCADE'
            },
            name: { type: Sequelize.STRING, allowNull: false },
            profileImageURL: { type: Sequelize.STRING, allowNull: false },
            salesforceId: { type: Sequelize.STRING, allowNull: true },
            agentUID: { type: Sequelize.STRING, allowNull: false },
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
        await queryInterface.dropTable('AgentAccountProfiles');
    }
};

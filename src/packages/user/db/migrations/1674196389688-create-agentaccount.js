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
            "onDelete": "RESTRICT",
            "onUpdate": "CASCADE",
            "enumOrSetValues": "",
            "default": "FALSE",
            "validations": {
                "typeError": "NUMBER",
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
            "onDelete": "",
            "onUpdate": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "typeError": "STRING",
                "required": "REQUIRED",
                "max": 20
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "salt",
            "type": "VARCHAR",
            "length": null,
            "autoIncrement": false,
            "unique": true,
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
                "max": 6
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "domain",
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
                "max": 64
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
        },
        {
            "Service": "User",
            "column": "assignedRoleNames",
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
                "typeError": "MIXED",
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
                defaultValue: false,
                references: {
                    model: 'Agents',
                    key: 'id'
                },
                onDelete: 'RESTRICT',
                onUpdate: 'CASCADE'
            },
            password: { type: Sequelize.TEXT, allowNull: false },
            salt: { type: Sequelize.STRING, unique: true, allowNull: false },
            domain: { type: Sequelize.STRING, allowNull: false },
            isDisabled: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
            assignedRoleNames: { type: Sequelize.JSON, allowNull: false },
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

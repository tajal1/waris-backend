/*
{
    "attributes": [
        {
            "Service": "User",
            "column": "agentAccountProfileId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "AgentAccountProfiles",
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
            "column": "sharedAgentAccountProfileId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "AgentAccountProfiles",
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
            "associatedModel": "AgentAccountProfiles",
            "foreignKey": "agentAccountProfileId",
            "sourceKey": "id",
            "as": "agentAccountProfile"
        },
        {
            "method": "belongsTo",
            "associatedModel": "AgentAccountProfiles",
            "foreignKey": "sharedAgentAccountProfileId",
            "sourceKey": "id",
            "as": "sharedAgentAccountProfile"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/agent_account_profiles/:agentAccountProfileId/sharings/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/agent_account_profiles/:agentAccountProfileId/sharings/:id"
        },
        {
            "method": "createModel",
            "url": "/api/agent_account_profiles/:agentAccountProfileId/sharings"
        },
        {
            "method": "patchModel",
            "url": "/api/agent_account_profiles/:agentAccountProfileId/sharings/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/agent_account_profiles/:agentAccountProfileId/sharings/:id"
        },
        {
            "method": "getModels",
            "url": "/api/agent_account_profiles/:agentAccountProfileId/sharings"
        }
    ],
    "name": "AgentAccountProfileSharings"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('AgentAccountProfileSharings', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            agentAccountProfileId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'AgentAccountProfiles',
                    key: 'id'
                },
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE'
            },
            sharedAgentAccountProfileId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'AgentAccountProfiles',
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
        await queryInterface.dropTable('AgentAccountProfileSharings');
    }
};

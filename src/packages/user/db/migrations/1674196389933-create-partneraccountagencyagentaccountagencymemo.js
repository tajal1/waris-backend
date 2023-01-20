/*
{
    "attributes": [
        {
            "Service": "User",
            "column": "partnerAccountAgencyId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "PartnerAccountAgencies",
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
            "column": "agentAccountAgencyId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "AgentAccountAgencies",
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
            "column": "timestamp",
            "type": "DATETIME",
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
                "typeError": "DATE",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "remarks",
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
                "required": "REQUIRED"
            },
            "allowNull": false
        }
    ],
    "associations": [
        {
            "method": "belongsTo",
            "associatedModel": "AgentAccountAgencies",
            "foreignKey": "agentAccountAgencyId",
            "sourceKey": "id",
            "as": "agentAccountAgency"
        },
        {
            "method": "belongsTo",
            "associatedModel": "PartnerAccountAgencies",
            "foreignKey": "partnerAccountAgencyId",
            "sourceKey": "id",
            "as": "partnerAccountAgency"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/partner_account_agencies/:partnerAccountAgencyId/agent_account_agencies/:agentAccountAgencyId/memos/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/partner_account_agencies/:partnerAccountAgencyId/agent_account_agencies/:agentAccountAgencyId/memos/:id"
        },
        {
            "method": "createModel",
            "url": "/api/partner_account_agencies/:partnerAccountAgencyId/agent_account_agencies/:agentAccountAgencyId/memos"
        },
        {
            "method": "patchModel",
            "url": "/api/partner_account_agencies/:partnerAccountAgencyId/agent_account_agencies/:agentAccountAgencyId/memos/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/partner_account_agencies/:partnerAccountAgencyId/agent_account_agencies/:agentAccountAgencyId/memos/:id"
        },
        {
            "method": "getModels",
            "url": "/api/partner_account_agencies/:partnerAccountAgencyId/agent_account_agencies/:agentAccountAgencyId/memos"
        }
    ],
    "name": "PartnerAccountAgencyAgentAccountAgencyMemos"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('PartnerAccountAgencyAgentAccountAgencyMemos', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            partnerAccountAgencyId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'PartnerAccountAgencies',
                    key: 'id'
                },
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE'
            },
            agentAccountAgencyId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'AgentAccountAgencies',
                    key: 'id'
                },
                onDelete: 'RESTRICT',
                onUpdate: 'CASCADE'
            },
            timestamp: { type: Sequelize.DATE, allowNull: false },
            remarks: { type: Sequelize.TEXT, allowNull: false },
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
        await queryInterface.dropTable('PartnerAccountAgencyAgentAccountAgencyMemos');
    }
};

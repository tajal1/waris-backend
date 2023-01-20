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
            "allowNull": true
        },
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
        }
    ],
    "associations": [
        {
            "method": "hasMany",
            "associatedModel": "PartnerAccountAgencyAgentAccountAgencyMemos",
            "foreign_key": "agentAccountAgencyId",
            "source_key": "id",
            "as": "partnerAccountAgencyAgentAccountAgencyMemos"
        },
        {
            "method": "hasMany",
            "associatedModel": "AgentAccountAgencyRolePermissions",
            "foreign_key": "agentAccountAgencyId",
            "source_key": "id",
            "as": "agentAccountAgencyRolePermissions"
        },
        {
            "method": "hasMany",
            "associatedModel": "AgencyClientContactMemos",
            "foreign_key": "agentAccountAgencyId",
            "source_key": "id",
            "as": "agencyClientContactMemos"
        },
        {
            "method": "hasMany",
            "associatedModel": "AgencyClientMemos",
            "foreign_key": "agentAccountAgencyId",
            "source_key": "id",
            "as": "agencyClientMemos"
        },
        {
            "method": "hasMany",
            "associatedModel": "AgentAccountAgencyPartnerAccountAgencyFavorites",
            "foreign_key": "agentAccountAgencyId",
            "source_key": "id",
            "as": "agentAccountAgencyPartnerAccountAgencyFavorites"
        },
        {
            "method": "hasMany",
            "associatedModel": "AgentAccountAgencyCounselingTimeSlots",
            "foreign_key": "agentAccountAgencyId",
            "source_key": "id",
            "as": "agentAccountAgencyCounselingTimeSlots"
        },
        {
            "method": "hasMany",
            "associatedModel": "AgencyClients",
            "foreign_key": "salesAgentAccountAgencyId",
            "source_key": "id",
            "as": "salesAgentInAgencyClients"
        },
        {
            "method": "hasMany",
            "associatedModel": "AgencyClients",
            "foreign_key": "authorAgentAccountAgencyId",
            "source_key": "id",
            "as": "authorInAgencyClients"
        },
        {
            "method": "hasMany",
            "associatedModel": "AgencyClients",
            "foreign_key": "lastUpdateAgentAccountAgencyId",
            "source_key": "id",
            "as": "lastUpdatedInAgencyClients"
        },
        {
            "method": "hasMany",
            "associatedModel": "AgencyClientContacts",
            "foreign_key": "salesAgentAccountAgencyId",
            "source_key": "id",
            "as": "salesAgentInAgencyClientContacts"
        },
        {
            "method": "hasMany",
            "associatedModel": "AgencyClientContacts",
            "foreign_key": "authorAgentAccountAgencyId",
            "source_key": "id",
            "as": "authorInAgencyClientContacts"
        },
        {
            "method": "hasMany",
            "associatedModel": "AgencyClientContacts",
            "foreign_key": "lastUpdateAgentAccountAgencyId",
            "source_key": "id",
            "as": "lastUpdatedInAgencyClientContacts"
        },
        {
            "method": "hasMany",
            "associatedModel": "MeetingSchedules",
            "foreign_key": "agentAccountAgencyId",
            "source_key": "id",
            "as": "meetingSchedules"
        },
        {
            "method": "hasMany",
            "associatedModel": "PartnerAccountAgencyCounselingMemos",
            "foreign_key": "agentAccountAgencyId",
            "source_key": "id",
            "as": "partnerAccountAgencyCounselingMemos"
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
            "associatedModel": "AgentAccounts",
            "foreignKey": "agentAccountId",
            "sourceKey": "id",
            "as": "agentAccount"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/agencies/:agencyId/agent_accounts/:agentAccountId"
        },
        {
            "method": "updateModel",
            "url": "/api/agencies/:agencyId/agent_accounts/:agentAccountId"
        },
        {
            "method": "createModel",
            "url": "/api/agencies/:agencyId/agent_accounts/:agentAccountId"
        },
        {
            "method": "patchModel",
            "url": "/api/agencies/:agencyId/agent_accounts/:agentAccountId"
        },
        {
            "method": "deleteModel",
            "url": "/api/agencies/:agencyId/agent_accounts/:agentAccountId"
        },
        {
            "method": "getModels",
            "url": "/api/agencies/:agencyId/agent_accounts"
        }
    ],
    "name": "AgentAccountAgencies"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('AgentAccountAgencies', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            agentAccountId: {
                type: Sequelize.INTEGER,
                allowNull: true,
                references: {
                    model: 'AgentAccounts',
                    key: 'id'
                },
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE'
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
        await queryInterface.dropTable('AgentAccountAgencies');
    }
};

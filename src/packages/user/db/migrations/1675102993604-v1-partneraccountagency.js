/*
{
    "attributes": [
        {
            "Service": "User",
            "column": "partnerAccountId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "PartnerAccounts",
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
            "column": "agencyId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "Agencies",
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
            "column": "counselorAgentAccountAgencyId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "AgentAccountAgencies",
            "onDelete": "SET NULL",
            "onUpdate": "CASCADE",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "typeError": "NUMBER"
            },
            "allowNull": true
        }
    ],
    "associations": [
        {
            "method": "hasMany",
            "associatedModel": "PartnerAccountAgencyAgentAccountAgencyMemos",
            "foreign_key": "partnerAccountAgencyId",
            "source_key": "id",
            "as": "partnerAccountAgencyAgentAccountAgencyMemos"
        },
        {
            "method": "hasMany",
            "associatedModel": "AgentAccountAgencyPartnerAccountAgencyFavorites",
            "foreign_key": "partnerAccountId",
            "source_key": "id",
            "as": "agentAccountAgencyPartnerAccountAgencyFavorites"
        },
        {
            "method": "hasMany",
            "associatedModel": "MeetingSchedules",
            "foreign_key": "partnerAccountAgencyId",
            "source_key": "id",
            "as": "meetingSchedules"
        },
        {
            "method": "hasMany",
            "associatedModel": "PartnerAccountAgencyCounselingMemos",
            "foreign_key": "partnerAccountAgencyId",
            "source_key": "id",
            "as": "partnerAccountAgencyCounselingMemos"
        },
        {
            "method": "hasMany",
            "associatedModel": "PartnerAccountJobs",
            "foreign_key": "partnerAccountAgencyId",
            "source_key": "id",
            "as": "partnerAccountJobs"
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
            "associatedModel": "PartnerAccounts",
            "foreignKey": "partnerAccountId",
            "sourceKey": "id",
            "as": "partnerAccount"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/agencies/:agencyId/partner_accounts/:partnerAccountId"
        },
        {
            "method": "updateModel",
            "url": "/api/agencies/:agencyId/partner_accounts/:partnerAccountId"
        },
        {
            "method": "createModel",
            "url": "/api/agencies/:agencyId/partner_accounts/:partnerAccountId"
        },
        {
            "method": "patchModel",
            "url": "/api/agencies/:agencyId/partner_accounts/:partnerAccountId"
        },
        {
            "method": "deleteModel",
            "url": "/api/agencies/:agencyId/partner_accounts/:partnerAccountId"
        },
        {
            "method": "getModels",
            "url": "/api/agencies/:agencyId/partner_accounts"
        }
    ],
    "name": "PartnerAccountAgencies"
}
*/
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn('PartnerAccountAgencies', 'counselorAgentAccountAgencyId', {
            type: Sequelize.INTEGER,
            allowNull: true,
            references: {
                model: 'AgentAccountAgencies',
                key: 'id'
            }
        });
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn('PartnerAccountAgencies', 'counselorAgentAccountAgencyId');
    }
};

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
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('PartnerAccountAgencies', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            partnerAccountId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'PartnerAccounts',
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
        await queryInterface.dropTable('PartnerAccountAgencies');
    }
};

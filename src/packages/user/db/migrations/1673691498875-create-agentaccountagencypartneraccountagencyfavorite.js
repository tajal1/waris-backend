/*
{
    "attributes": [
        {
            "Service": "User",
            "column": "AgentAccountAgencyId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "AgentAccountAgencies",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "PartnerAccountAgencyId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "PartnerAccountAgencies",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "isFavorite",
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
            "method": "belongsTo",
            "associatedModel": "AgentAccountAgencies",
            "foreignKey": "agentAccountAgencyId",
            "sourceKey": "id",
            "as": "agentAccountAgency"
        },
        {
            "method": "belongsTo",
            "associatedModel": "PartnerAccountAgencies",
            "foreignKey": "partnerAccountId",
            "sourceKey": "id",
            "as": "partnerAccount"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/agent_account_agencies/:agentAccountAgencyId/partner_account_agency_favorites/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/agent_account_agencies/:agentAccountAgencyId/partner_account_agency_favorites/:id"
        },
        {
            "method": "createModel",
            "url": "/api/agent_account_agencies/:agentAccountAgencyId/partner_account_agency_favorites"
        },
        {
            "method": "patchModel",
            "url": "/api/agent_account_agencies/:agentAccountAgencyId/partner_account_agency_favorites/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/agent_account_agencies/:agentAccountAgencyId/partner_account_agency_favorites/:id"
        },
        {
            "method": "getModels",
            "url": "/api/agent_account_agencies/:agentAccountAgencyId/partner_account_agency_favorites"
        }
    ],
    "name": "AgentAccountAgencyPartnerAccountAgencyFavorites"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('AgentAccountAgencyPartnerAccountAgencyFavorites', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            AgentAccountAgencyId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'AgentAccountAgencies',
                    key: 'id'
                }
            },
            PartnerAccountAgencyId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'PartnerAccountAgencies',
                    key: 'id'
                }
            },
            isFavorite: { type: Sequelize.BOOLEAN, allowNull: false },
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
        await queryInterface.dropTable('AgentAccountAgencyPartnerAccountAgencyFavorites');
    }
};

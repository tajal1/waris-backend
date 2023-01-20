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
            "column": "note",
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
        },
        {
            "Service": "User",
            "column": "date",
            "type": "DATE",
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
        }
    ],
    "associations": [
        {
            "method": "belongsTo",
            "associatedModel": "PartnerAccountAgencies",
            "foreignKey": "partnerAccountAgencyId",
            "sourceKey": "id",
            "as": "partnerAccountAgency"
        },
        {
            "method": "belongsTo",
            "associatedModel": "AgentAccountAgencies",
            "foreignKey": "agentAccountAgencyId",
            "sourceKey": "id",
            "as": "agentAccountAgency"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/partner_account_agencies/:partnerAccountAgencyId/counseling_memos/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/partner_account_agencies/:partnerAccountAgencyId/counseling_memos/:id"
        },
        {
            "method": "createModel",
            "url": "/api/partner_account_agencies/:partnerAccountAgencyId/counseling_memos"
        },
        {
            "method": "patchModel",
            "url": "/api/partner_account_agencies/:partnerAccountAgencyId/counseling_memos/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/partner_account_agencies/:partnerAccountAgencyId/counseling_memos/:id"
        },
        {
            "method": "getModels",
            "url": "/api/partner_account_agencies/:partnerAccountAgencyId/counseling_memos"
        }
    ],
    "name": "PartnerAccountAgencyCounselingMemos"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('PartnerAccountAgencyCounselingMemos', {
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
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE'
            },
            note: { type: Sequelize.TEXT, allowNull: false },
            date: { type: Sequelize.DATE, allowNull: false },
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
        await queryInterface.dropTable('PartnerAccountAgencyCounselingMemos');
    }
};

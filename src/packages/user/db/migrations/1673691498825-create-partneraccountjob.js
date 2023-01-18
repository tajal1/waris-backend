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
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "required": "REQUIRED"
            },
            "allowNull": false
        },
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
            "enumOrSetValues": "",
            "default": "",
            "validations": {},
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "jobId",
            "type": "VARCHAR",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "jobProgressId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {},
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "approach",
            "type": "ENUM",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": [
                "recommendation",
                "application"
            ],
            "default": "",
            "validations": {
                "typeError": "MIXED",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "expiry",
            "type": "DATE",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "typeError": "DATE",
                "required": "REQUIRED"
            },
            "allowNull": true
        }
    ],
    "associations": [
        {
            "method": "belongsTo",
            "associatedModel": "PartnerAccounts",
            "foreignKey": "partnerAccountId",
            "sourceKey": "id",
            "as": "partnerAccount"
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
            "url": "/api/partner_account_jobs/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/partner_account_jobs/:id"
        },
        {
            "method": "createModel",
            "url": "/api/partner_account_jobs"
        },
        {
            "method": "patchModel",
            "url": "/api/partner_account_jobs/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/partner_account_jobs/:id"
        },
        {
            "method": "getModels",
            "url": "/api/partner_account_jobs"
        }
    ],
    "name": "PartnerAccountJobs"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('PartnerAccountJobs', {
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
                }
            },
            partnerAccountAgencyId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'PartnerAccountAgencies',
                    key: 'id'
                }
            },
            jobId: { type: Sequelize.STRING, allowNull: false },
            jobProgressId: { type: Sequelize.INTEGER, allowNull: false },
            approach: { type: Sequelize.ENUM('RECOMMENDATION', 'APPLICATION'), allowNull: false },
            expiry: { type: Sequelize.DATE, allowNull: true },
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
        await queryInterface.dropTable('PartnerAccountJobs');
    }
};

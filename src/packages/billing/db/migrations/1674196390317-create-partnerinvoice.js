/*
{
    "attributes": [
        {
            "Service": "Billing",
            "column": "jobId",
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
        },
        {
            "Service": "Billing",
            "column": "agencyId",
            "type": "INT",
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
                "typeError": "NUMBER",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "Billing",
            "column": "partnerAccountAgencyId",
            "type": "INT",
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
                "typeError": "NUMBER",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "Billing",
            "column": "reviewStatus",
            "type": "ENUM",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "onDelete": "",
            "onUpdate": "",
            "enumOrSetValues": [
                "ok",
                "fix",
                "unconfirmed"
            ],
            "default": "unconfirmed",
            "validations": {
                "typeError": "MIXED",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "Billing",
            "column": "issuanceDate",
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
                "typeError": "DATE"
            },
            "allowNull": true
        },
        {
            "Service": "Billing",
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
                "typeError": "STRING"
            },
            "allowNull": true
        }
    ],
    "associations": [
        {
            "method": "hasMany",
            "associatedModel": "PartnerInvoiceOperationBills",
            "foreign_key": "partnerInvoiceId",
            "source_key": "id",
            "as": "partnerInvoiceOperationBills"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/partner_invoices/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/partner_invoices/:id"
        },
        {
            "method": "createModel",
            "url": "/api/partner_invoices"
        },
        {
            "method": "patchModel",
            "url": "/api/partner_invoices/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/partner_invoices/:id"
        },
        {
            "method": "getModels",
            "url": "/api/partner_invoices"
        }
    ],
    "name": "PartnerInvoices"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('PartnerInvoices', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            jobId: { type: Sequelize.STRING, allowNull: false },
            agencyId: { type: Sequelize.INTEGER, allowNull: false },
            partnerAccountAgencyId: { type: Sequelize.INTEGER, allowNull: false },
            reviewStatus: {
                type: Sequelize.ENUM('ok', 'fix', 'unconfirmed'),
                allowNull: false,
                defaultValue: 'unconfirmed'
            },
            issuanceDate: { type: Sequelize.DATE, allowNull: true },
            remarks: { type: Sequelize.TEXT, allowNull: true },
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
        await queryInterface.dropTable('PartnerInvoices');
    }
};

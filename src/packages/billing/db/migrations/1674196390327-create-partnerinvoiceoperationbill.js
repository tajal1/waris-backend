/*
{
    "attributes": [
        {
            "Service": "Billing",
            "column": "partnerInvoiceId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "PartnerInvoices",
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
            "Service": "Billing",
            "column": "operationBillId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "OperationBills",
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
            "method": "belongsTo",
            "associatedModel": "OperationBills",
            "foreignKey": "operationBillId",
            "sourceKey": "id",
            "as": "operationBill"
        },
        {
            "method": "belongsTo",
            "associatedModel": "PartnerInvoices",
            "foreignKey": "partnerInvoiceId",
            "sourceKey": "id",
            "as": "partnerInvoice"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/partner_invoices/:partnerInvoiceId/operation_bills/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/partner_invoices/:partnerInvoiceId/operation_bills/:id"
        },
        {
            "method": "createModel",
            "url": "/api/partner_invoices/:partnerInvoiceId/operation_bills"
        },
        {
            "method": "patchModel",
            "url": "/api/partner_invoices/:partnerInvoiceId/operation_bills/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/partner_invoices/:partnerInvoiceId/operation_bills/:id"
        },
        {
            "method": "getModels",
            "url": "/api/partner_invoices/:partnerInvoiceId/operation_bills"
        }
    ],
    "name": "PartnerInvoiceOperationBills"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('PartnerInvoiceOperationBills', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            partnerInvoiceId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'PartnerInvoices',
                    key: 'id'
                },
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE'
            },
            operationBillId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'OperationBills',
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
        await queryInterface.dropTable('PartnerInvoiceOperationBills');
    }
};

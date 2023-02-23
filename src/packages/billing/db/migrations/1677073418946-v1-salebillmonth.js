/*
{
    "attributes": [
        {
            "Service": "Billing",
            "column": "saleBillId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "SaleBills",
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
            "column": "expectedBillingDate",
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
        },
        {
            "Service": "Billing",
            "column": "billAmount",
            "type": "FLOAT",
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
            "column": "expenseAmount",
            "type": "FLOAT",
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
            "column": "memo",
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
                "typeError": "STRING"
            },
            "allowNull": true
        },
        {
            "Service": "Billing",
            "column": "isSaleRequestConfirmed",
            "type": "TINYINT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "onDelete": "",
            "onUpdate": "",
            "enumOrSetValues": "",
            "default": "FALSE",
            "validations": {
                "typeError": "BOOLEAN",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "Billing",
            "column": "isProcessed",
            "type": "TINYINT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "onDelete": "",
            "onUpdate": "",
            "enumOrSetValues": "",
            "default": "FALSE",
            "validations": {
                "typeError": "BOOLEAN",
                "required": "REQUIRED"
            },
            "allowNull": false
        }
    ],
    "associations": [
        {
            "method": "belongsTo",
            "associatedModel": "SaleBills",
            "foreignKey": "saleBillId",
            "sourceKey": "id",
            "as": "saleBill"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/sale_bills/:saleBillId/months/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/sale_bills/:saleBillId/months/:id"
        },
        {
            "method": "createModel",
            "url": "/api/sale_bills/:saleBillId/months"
        },
        {
            "method": "patchModel",
            "url": "/api/sale_bills/:saleBillId/months/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/sale_bills/:saleBillId/months/:id"
        },
        {
            "method": "getModels",
            "url": "/api/sale_bills/:saleBillId/months"
        }
    ],
    "name": "SaleBillMonths"
}
*/
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn('SaleBillMonths', 'expenseAmount', { type: Sequelize.FLOAT, allowNull: false });
        await queryInterface.removeColumn('SaleBillMonths', 'expAmount');
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn('SaleBillMonths', 'expenseAmount');
        await queryInterface.addColumn('SaleBillMonths', 'expAmount', { type: Sequelize.FLOAT, allowNull: false });
    }
};

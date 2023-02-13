/*
{
    "attributes": [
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
        },
        {
            "Service": "Billing",
            "column": "type",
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
                "job",
                "expense"
            ],
            "default": "",
            "validations": {
                "typeError": "MIXED",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "Billing",
            "column": "name",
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
            "column": "unitPrice",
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
            "column": "isTaxedUnitPrice",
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
            "column": "quantity",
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
            "default": "1",
            "validations": {
                "typeError": "NUMBER",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "Billing",
            "column": "unit",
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
                "subject",
                "month",
                "time",
                "day"
            ],
            "default": "",
            "validations": {
                "typeError": "MIXED",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "Billing",
            "column": "taxRate",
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
            "column": "tax",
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
            "column": "price",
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
            "associatedModel": "OperationBills",
            "foreignKey": "operationBillId",
            "sourceKey": "id",
            "as": "operationBill"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/operation_bills/:operationBillId/items/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/operation_bills/:operationBillId/items/:id"
        },
        {
            "method": "createModel",
            "url": "/api/operation_bills/:operationBillId/items"
        },
        {
            "method": "patchModel",
            "url": "/api/operation_bills/:operationBillId/items/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/operation_bills/:operationBillId/items/:id"
        },
        {
            "method": "getModels",
            "url": "/api/operation_bills/:operationBillId/items"
        }
    ],
    "name": "OperationBillItems"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('OperationBillItems', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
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
            type: { type: Sequelize.ENUM('job', 'expense'), allowNull: false },
            name: { type: Sequelize.STRING, allowNull: false },
            unitPrice: { type: Sequelize.FLOAT, allowNull: false },
            isTaxedUnitPrice: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
            quantity: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 1 },
            unit: { type: Sequelize.ENUM('subject', 'month', 'time', 'day'), allowNull: false },
            taxRate: { type: Sequelize.FLOAT, allowNull: false },
            tax: { type: Sequelize.FLOAT, allowNull: false },
            price: { type: Sequelize.FLOAT, allowNull: false },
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
        await queryInterface.dropTable('OperationBillItems');
    }
};

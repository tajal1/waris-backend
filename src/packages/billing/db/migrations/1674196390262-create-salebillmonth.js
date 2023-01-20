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
            "column": "expAmount",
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
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('SaleBillMonths', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            saleBillId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'SaleBills',
                    key: 'id'
                },
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE'
            },
            expectedBillingDate: { type: Sequelize.DATE, allowNull: false },
            billAmount: { type: Sequelize.FLOAT, allowNull: false },
            expAmount: { type: Sequelize.FLOAT, allowNull: false },
            memo: { type: Sequelize.STRING, allowNull: true },
            isSaleRequestConfirmed: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
            isProcessed: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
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
        await queryInterface.dropTable('SaleBillMonths');
    }
};

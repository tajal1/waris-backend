/*
{
    "attributes": [
        {
            "Service": "Billing",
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
            "validations": {
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "Billing",
            "column": "jobId",
            "type": "INT",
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
            "Service": "Billing",
            "column": "agencyId",
            "type": "INT",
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
            "Service": "Billing",
            "column": "quotationId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "Quotations",
            "enumOrSetValues": "",
            "default": "",
            "validations": {},
            "allowNull": true
        },
        {
            "Service": "Billing",
            "column": "saleBillUID",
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
            "Service": "Billing",
            "column": "invoiceTitle",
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
            "Service": "Billing",
            "column": "issueDate",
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
            "enumOrSetValues": "",
            "default": "",
            "validations": {},
            "allowNull": true
        }
    ],
    "associations": [
        {
            "method": "hasMany",
            "associatedModel": "SaleBillMonths",
            "foreign_key": "saleBillId",
            "source_key": "id",
            "as": "saleBillMonths"
        },
        {
            "method": "belongsTo",
            "associatedModel": "Quotations",
            "foreignKey": "quotationId",
            "sourceKey": "id",
            "as": "quotation"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/sale_bills/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/sale_bills/:id"
        },
        {
            "method": "createModel",
            "url": "/api/sale_bills"
        },
        {
            "method": "patchModel",
            "url": "/api/sale_bills/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/sale_bills/:id"
        },
        {
            "method": "getModels",
            "url": "/api/sale_bills"
        }
    ],
    "name": "SaleBills"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('SaleBills', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            jobProgressId: { type: Sequelize.INTEGER, allowNull: false },
            jobId: { type: Sequelize.INTEGER, allowNull: false },
            agencyId: { type: Sequelize.INTEGER, allowNull: false },
            quotationId: {
                type: Sequelize.INTEGER,
                allowNull: true,
                references: {
                    model: 'Quotations',
                    key: 'id'
                }
            },
            saleBillUID: { type: Sequelize.STRING, allowNull: false },
            invoiceTitle: { type: Sequelize.STRING, allowNull: false },
            issueDate: { type: Sequelize.DATE, allowNull: false },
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
        await queryInterface.dropTable('SaleBills');
    }
};

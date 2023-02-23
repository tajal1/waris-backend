/*
{
    "attributes": [
        {
            "Service": "Billing",
            "column": "quotationId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "",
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
        }
    ],
    "associations": [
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
            "url": "/api/quotations/:quotationId/partners/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/quotations/:quotationId/partners/:id"
        },
        {
            "method": "createModel",
            "url": "/api/quotations/:quotationId/partners"
        },
        {
            "method": "patchModel",
            "url": "/api/quotations/:quotationId/partners/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/quotations/:quotationId/partners/:id"
        },
        {
            "method": "getModels",
            "url": "/api/quotations/:quotationId/partners"
        }
    ],
    "name": "QuotationPartners"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('QuotationPartners', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            quotationId: { type: Sequelize.INTEGER, allowNull: false, onDelete: 'CASCADE', onUpdate: 'CASCADE' },
            partnerAccountAgencyId: { type: Sequelize.INTEGER, allowNull: false },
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
        await queryInterface.dropTable('QuotationPartners');
    }
};

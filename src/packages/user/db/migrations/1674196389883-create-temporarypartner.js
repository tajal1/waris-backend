/*
{
    "attributes": [
        {
            "Service": "User",
            "column": "email",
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
                "email": "EMAIL",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "isEmailVerified",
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
                "typeError": "BOOLEAN"
            },
            "allowNull": true
        },
        {
            "Service": "User",
            "column": "isAgreedTerms",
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
            "default": "",
            "validations": {
                "typeError": "BOOLEAN"
            },
            "allowNull": true
        },
        {
            "Service": "User",
            "column": "isAgreedPDSTerms",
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
            "default": "",
            "validations": {
                "typeError": "BOOLEAN"
            },
            "allowNull": true
        }
    ],
    "associations": [],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/temporary_partners/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/temporary_partners/:id"
        },
        {
            "method": "createModel",
            "url": "/api/temporary_partners"
        },
        {
            "method": "patchModel",
            "url": "/api/temporary_partners/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/temporary_partners/:id"
        },
        {
            "method": "getModels",
            "url": "/api/temporary_partners"
        }
    ],
    "name": "TemporaryPartners"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('TemporaryPartners', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            email: { type: Sequelize.STRING, allowNull: false },
            isEmailVerified: { type: Sequelize.BOOLEAN, allowNull: true, defaultValue: false },
            isAgreedTerms: { type: Sequelize.BOOLEAN, allowNull: true },
            isAgreedPDSTerms: { type: Sequelize.BOOLEAN, allowNull: true },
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
        await queryInterface.dropTable('TemporaryPartners');
    }
};

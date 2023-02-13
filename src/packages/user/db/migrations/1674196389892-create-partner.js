/*
{
    "attributes": [
        {
            "Service": "User",
            "column": "email",
            "type": "VARCHAR",
            "length": null,
            "autoIncrement": false,
            "unique": true,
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
            "default": "",
            "validations": {
                "typeError": "BOOLEAN",
                "required": "REQUIRED"
            },
            "allowNull": false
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
                "typeError": "BOOLEAN",
                "required": "REQUIRED"
            },
            "allowNull": false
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
                "typeError": "BOOLEAN",
                "required": "REQUIRED"
            },
            "allowNull": false
        }
    ],
    "associations": [
        {
            "method": "hasMany",
            "associatedModel": "PartnerAccounts",
            "foreign_key": "partnerId",
            "source_key": "id",
            "as": "partnerAccounts"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/partners/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/partners/:id"
        },
        {
            "method": "createModel",
            "url": "/api/partners"
        },
        {
            "method": "patchModel",
            "url": "/api/partners/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/partners/:id"
        },
        {
            "method": "getModels",
            "url": "/api/partners"
        }
    ],
    "name": "Partners"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('Partners', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            email: { type: Sequelize.STRING, unique: true, allowNull: false },
            isEmailVerified: { type: Sequelize.BOOLEAN, allowNull: false },
            isAgreedTerms: { type: Sequelize.BOOLEAN, allowNull: false },
            isAgreedPDSTerms: { type: Sequelize.BOOLEAN, allowNull: false },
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
        await queryInterface.dropTable('Partners');
    }
};

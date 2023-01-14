/*
{
    "attributes": [
        {
            "Service": "User",
            "column": "partnerId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "Partners",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "password",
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
                "required": "REQUIRED",
                "max": 20
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "lastLogin",
            "type": "BIGINT",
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
            "associatedModel": "PartnerAccountRoles",
            "foreign_key": "partnerAccountId",
            "source_key": "id",
            "as": "partnerAccountRoles"
        },
        {
            "method": "hasMany",
            "associatedModel": "PartnerAccountJobFavorites",
            "foreign_key": "partnerAccountId",
            "source_key": "id",
            "as": "partnerAccountJobFavorites"
        },
        {
            "method": "hasMany",
            "associatedModel": "PartnerAccountAgencies",
            "foreign_key": "partnerAccountId",
            "source_key": "id",
            "as": "partnerAccountAgencies"
        },
        {
            "method": "hasMany",
            "associatedModel": "PartnerAccountJobs",
            "foreign_key": "partnerAccountId",
            "source_key": "id",
            "as": "partnerAccountJobs"
        },
        {
            "method": "belongsTo",
            "associatedModel": "Partners",
            "foreignKey": "partnerId",
            "sourceKey": "id",
            "as": "partner"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/partners/:partnerId/accounts/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/partners/:partnerId/accounts/:id"
        },
        {
            "method": "createModel",
            "url": "/api/partners/:partnerId/accounts"
        },
        {
            "method": "patchModel",
            "url": "/api/partners/:partnerId/accounts/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/partners/:partnerId/accounts/:id"
        },
        {
            "method": "getModels",
            "url": "/api/partners/:partnerId/accounts"
        }
    ],
    "name": "PartnerAccounts"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('PartnerAccounts', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            partnerId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'Partners',
                    key: 'id'
                }
            },
            password: { type: Sequelize.STRING, allowNull: false },
            lastLogin: { type: Sequelize.BIGINT, allowNull: true },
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
        await queryInterface.dropTable('PartnerAccounts');
    }
};

/*
{
    "attributes": [
        {
            "Service": "User",
            "column": "partnerAccountId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "PartnerAccounts",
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
            "Service": "User",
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
        }
    ],
    "associations": [
        {
            "method": "belongsTo",
            "associatedModel": "PartnerAccounts",
            "foreignKey": "partnerAccountId",
            "sourceKey": "id",
            "as": "partnerAccount"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/partner_accounts/:partnerAccountId/job_favorites/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/partner_accounts/:partnerAccountId/job_favorites/:id"
        },
        {
            "method": "createModel",
            "url": "/api/partner_accounts/:partnerAccountId/job_favorites"
        },
        {
            "method": "patchModel",
            "url": "/api/partner_accounts/:partnerAccountId/job_favorites/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/partner_accounts/:partnerAccountId/job_favorites/:id"
        },
        {
            "method": "getModels",
            "url": "/api/partner_accounts/:partnerAccountId/job_favorites"
        }
    ],
    "name": "PartnerAccountJobFavorites"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('PartnerAccountJobFavorites', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            partnerAccountId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'PartnerAccounts',
                    key: 'id'
                },
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE'
            },
            jobId: { type: Sequelize.STRING, allowNull: false },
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
        await queryInterface.dropTable('PartnerAccountJobFavorites');
    }
};

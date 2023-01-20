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
                "typeError": "NUMBER"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "roleId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "Roles",
            "onDelete": "RESTRICT",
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
            "associatedModel": "PartnerAccounts",
            "foreignKey": "partnerAccountId",
            "sourceKey": "id",
            "as": "partnerAccount"
        },
        {
            "method": "belongsTo",
            "associatedModel": "Roles",
            "foreignKey": "roleId",
            "sourceKey": "id",
            "as": "role"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/partner_accounts/:partnerAccountId/roles/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/partner_accounts/:partnerAccountId/roles/:id"
        },
        {
            "method": "createModel",
            "url": "/api/partner_accounts/:partnerAccountId/roles"
        },
        {
            "method": "patchModel",
            "url": "/api/partner_accounts/:partnerAccountId/roles/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/partner_accounts/:partnerAccountId/roles/:id"
        },
        {
            "method": "getModels",
            "url": "/api/partner_accounts/:partnerAccountId/roles"
        }
    ],
    "name": "PartnerAccountRoles"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('PartnerAccountRoles', {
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
            roleId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'Roles',
                    key: 'id'
                },
                onDelete: 'RESTRICT',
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
        await queryInterface.dropTable('PartnerAccountRoles');
    }
};

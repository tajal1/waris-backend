/*
{
    "attributes": [
        {
            "Service": "Messaging",
            "column": "agencyId",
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
        },
        {
            "Service": "Messaging",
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
            "Service": "Messaging",
            "column": "accessGroups",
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
                "system",
                "agent",
                "partner"
            ],
            "default": "agent",
            "validations": {
                "typeError": "MIXED",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "Messaging",
            "column": "receiverAgentAccountAgencyIds",
            "type": "JSON",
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
                "typeError": "MIXED"
            },
            "allowNull": true
        },
        {
            "Service": "Messaging",
            "column": "status",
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
                "active",
                "inactive"
            ],
            "default": "",
            "validations": {
                "typeError": "MIXED",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "Messaging",
            "column": "isDefault",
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
    "associations": [],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/message_recipient_groups/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/message_recipient_groups/:id"
        },
        {
            "method": "createModel",
            "url": "/api/message_recipient_groups"
        },
        {
            "method": "patchModel",
            "url": "/api/message_recipient_groups/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/message_recipient_groups/:id"
        },
        {
            "method": "getModels",
            "url": "/api/message_recipient_groups"
        }
    ],
    "name": "MessageRecipientGroups"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('MessageRecipientGroups', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            agencyId: { type: Sequelize.INTEGER, allowNull: false },
            name: { type: Sequelize.STRING, allowNull: false },
            accessGroups: {
                type: Sequelize.ENUM('system', 'agent', 'partner'),
                allowNull: false,
                defaultValue: 'agent'
            },
            receiverAgentAccountAgencyIds: { type: Sequelize.JSON, allowNull: true },
            status: { type: Sequelize.ENUM('active', 'inactive'), allowNull: false },
            isDefault: { type: Sequelize.BOOLEAN, allowNull: false },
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
        await queryInterface.dropTable('MessageRecipientGroups');
    }
};

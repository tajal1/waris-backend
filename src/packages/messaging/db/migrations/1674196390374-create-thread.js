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
                "typeError": "STRING"
            },
            "allowNull": true
        },
        {
            "Service": "Messaging",
            "column": "ownerId",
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
            "column": "group",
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
            "default": "",
            "validations": {
                "typeError": "MIXED",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "Messaging",
            "column": "messageRecipientGroupId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "MessageRecipientGroups",
            "onDelete": "NO ACTION",
            "onUpdate": "CASCADE",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "typeError": "NUMBER"
            },
            "allowNull": true
        },
        {
            "Service": "Messaging",
            "column": "filterTag",
            "type": "CHAR",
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
            "allowNull": false
        }
    ],
    "associations": [
        {
            "method": "hasMany",
            "associatedModel": "ThreadMessages",
            "foreign_key": "threadId",
            "source_key": "id",
            "as": "threadMessages"
        },
        {
            "method": "hasMany",
            "associatedModel": "ThreadUsers",
            "foreign_key": "threadId",
            "source_key": "id",
            "as": "threadUsers"
        },
        {
            "method": "hasMany",
            "associatedModel": "ThreadDrafts",
            "foreign_key": "threadId",
            "source_key": "id",
            "as": "threadDrafts"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/threads/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/threads/:id"
        },
        {
            "method": "createModel",
            "url": "/api/threads"
        },
        {
            "method": "patchModel",
            "url": "/api/threads/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/threads/:id"
        },
        {
            "method": "getModels",
            "url": "/api/threads"
        }
    ],
    "name": "Threads"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('Threads', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            agencyId: { type: Sequelize.INTEGER, allowNull: false },
            name: { type: Sequelize.STRING, allowNull: true },
            ownerId: { type: Sequelize.INTEGER, allowNull: false },
            group: { type: Sequelize.ENUM('system', 'agent', 'partner'), allowNull: false },
            messageRecipientGroupId: {
                type: Sequelize.INTEGER,
                allowNull: true,
                references: {
                    model: 'MessageRecipientGroups',
                    key: 'id'
                },
                onDelete: 'NO ACTION',
                onUpdate: 'CASCADE'
            },
            filterTag: { type: Sequelize.STRING, allowNull: false },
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
        await queryInterface.dropTable('Threads');
    }
};

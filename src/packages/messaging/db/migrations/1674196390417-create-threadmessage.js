/*
{
    "attributes": [
        {
            "Service": "Messaging",
            "column": "threadId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "Threads",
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
            "Service": "Messaging",
            "column": "senderId",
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
            "column": "senderGroup",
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
            "column": "message",
            "type": "TEXT",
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
            "method": "hasMany",
            "associatedModel": "ThreadMessageAttachments",
            "foreign_key": "threadMessageId",
            "source_key": "id",
            "as": "threadMessageAttachments"
        },
        {
            "method": "hasMany",
            "associatedModel": "ThreadMessageReadStatuses",
            "foreign_key": "threadMessageId",
            "source_key": "id",
            "as": "threadMessageReadStatuses"
        },
        {
            "method": "hasMany",
            "associatedModel": "ThreadMessageNotifications",
            "foreign_key": "threadMessageId",
            "source_key": "id",
            "as": "threadMessageNotifications"
        },
        {
            "method": "belongsTo",
            "associatedModel": "Threads",
            "foreignKey": "threadId",
            "sourceKey": "id",
            "as": "thread"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/threads/:threadId/messages/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/threads/:threadId/messages/:id"
        },
        {
            "method": "createModel",
            "url": "/api/threads/:threadId/messages"
        },
        {
            "method": "patchModel",
            "url": "/api/threads/:threadId/messages/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/threads/:threadId/messages/:id"
        },
        {
            "method": "getModels",
            "url": "/api/threads/:threadId/messages"
        }
    ],
    "name": "ThreadMessages"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('ThreadMessages', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            threadId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'Threads',
                    key: 'id'
                },
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE'
            },
            senderId: { type: Sequelize.INTEGER, allowNull: false },
            senderGroup: { type: Sequelize.ENUM('system', 'agent', 'partner'), allowNull: false },
            message: { type: Sequelize.TEXT, allowNull: false },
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
        await queryInterface.dropTable('ThreadMessages');
    }
};

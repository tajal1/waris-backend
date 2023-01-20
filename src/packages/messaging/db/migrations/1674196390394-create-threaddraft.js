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
            "column": "userId",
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
            "associatedModel": "ThreadDraftAttachments",
            "foreign_key": "threadDraftId",
            "source_key": "id",
            "as": "threadDraftAttachments"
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
            "url": "/api/threads/:threadId/drafts/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/threads/:threadId/drafts/:id"
        },
        {
            "method": "createModel",
            "url": "/api/threads/:threadId/drafts"
        },
        {
            "method": "patchModel",
            "url": "/api/threads/:threadId/drafts/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/threads/:threadId/drafts/:id"
        },
        {
            "method": "getModels",
            "url": "/api/threads/:threadId/drafts"
        }
    ],
    "name": "ThreadDrafts"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('ThreadDrafts', {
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
            userId: { type: Sequelize.INTEGER, allowNull: false },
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
        await queryInterface.dropTable('ThreadDrafts');
    }
};

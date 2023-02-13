/*
{
    "attributes": [
        {
            "Service": "Messaging",
            "column": "threadMessageId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "ThreadMessages",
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
            "column": "attachmentName",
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
            "column": "attachmentURL",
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
        },
        {
            "Service": "Messaging",
            "column": "isDeleted",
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
            "method": "belongsTo",
            "associatedModel": "ThreadMessages",
            "foreignKey": "threadMessageId",
            "sourceKey": "id",
            "as": "threadMessage"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/thread_messages/:threadMessageId/attachments/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/thread_messages/:threadMessageId/attachments/:id"
        },
        {
            "method": "createModel",
            "url": "/api/thread_messages/:threadMessageId/attachments"
        },
        {
            "method": "patchModel",
            "url": "/api/thread_messages/:threadMessageId/attachments/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/thread_messages/:threadMessageId/attachments/:id"
        },
        {
            "method": "getModels",
            "url": "/api/thread_messages/:threadMessageId/attachments"
        }
    ],
    "name": "ThreadMessageAttachments"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('ThreadMessageAttachments', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            threadMessageId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'ThreadMessages',
                    key: 'id'
                },
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE'
            },
            attachmentName: { type: Sequelize.STRING, allowNull: false },
            attachmentURL: { type: Sequelize.TEXT, allowNull: false },
            isDeleted: { type: Sequelize.BOOLEAN, allowNull: false },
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
        await queryInterface.dropTable('ThreadMessageAttachments');
    }
};

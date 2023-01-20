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
            "column": "isRead",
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
            "url": "/api/thread_messages/:threadMessageId/read_statuses/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/thread_messages/:threadMessageId/read_statuses/:id"
        },
        {
            "method": "createModel",
            "url": "/api/thread_messages/:threadMessageId/read_statuses"
        },
        {
            "method": "patchModel",
            "url": "/api/thread_messages/:threadMessageId/read_statuses/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/thread_messages/:threadMessageId/read_statuses/:id"
        },
        {
            "method": "getModels",
            "url": "/api/thread_messages/:threadMessageId/read_statuses"
        }
    ],
    "name": "ThreadMessageReadStatuses"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('ThreadMessageReadStatuses', {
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
            userId: { type: Sequelize.INTEGER, allowNull: false },
            group: { type: Sequelize.ENUM('system', 'agent', 'partner'), allowNull: false },
            isRead: { type: Sequelize.BOOLEAN, allowNull: false },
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
        await queryInterface.dropTable('ThreadMessageReadStatuses');
    }
};

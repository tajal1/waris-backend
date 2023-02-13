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
            "column": "agentAccountAgencyId",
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
            "url": "/api/thread_messages/:threadMessageId/notifications/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/thread_messages/:threadMessageId/notifications/:id"
        },
        {
            "method": "createModel",
            "url": "/api/thread_messages/:threadMessageId/notifications"
        },
        {
            "method": "patchModel",
            "url": "/api/thread_messages/:threadMessageId/notifications/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/thread_messages/:threadMessageId/notifications/:id"
        },
        {
            "method": "getModels",
            "url": "/api/thread_messages/:threadMessageId/notifications"
        }
    ],
    "name": "ThreadMessageNotifications"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('ThreadMessageNotifications', {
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
            agentAccountAgencyId: { type: Sequelize.INTEGER, allowNull: false },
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
        await queryInterface.dropTable('ThreadMessageNotifications');
    }
};

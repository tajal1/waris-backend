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
            "enumOrSetValues": "",
            "default": "",
            "validations": {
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
            "enumOrSetValues": "",
            "default": "",
            "validations": {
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
            "column": "actions",
            "type": "ENUM",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": [
                "read",
                "write"
            ],
            "default": "",
            "validations": {
                "typeError": "MIXED",
                "required": "REQUIRED"
            },
            "allowNull": false
        }
    ],
    "associations": [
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
            "url": "/api/threads/:threadId/users/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/threads/:threadId/users/:id"
        },
        {
            "method": "createModel",
            "url": "/api/threads/:threadId/users"
        },
        {
            "method": "patchModel",
            "url": "/api/threads/:threadId/users/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/threads/:threadId/users/:id"
        },
        {
            "method": "getModels",
            "url": "/api/threads/:threadId/users"
        }
    ],
    "name": "ThreadUsers"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('ThreadUsers', {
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
                }
            },
            userId: { type: Sequelize.INTEGER, allowNull: false },
            group: { type: Sequelize.ENUM('SYSTEM', 'AGENT', 'PARTNER'), allowNull: false },
            actions: { type: Sequelize.ENUM('READ', 'WRITE'), allowNull: false },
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
        await queryInterface.dropTable('ThreadUsers');
    }
};

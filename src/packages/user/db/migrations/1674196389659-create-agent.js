/*
{
    "attributes": [
        {
            "Service": "User",
            "column": "email",
            "type": "VARCHAR",
            "length": null,
            "autoIncrement": false,
            "unique": true,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "onDelete": "",
            "onUpdate": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "typeError": "STRING",
                "email": "EMAIL",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "isEmailVerified",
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
            "default": "FALSE",
            "validations": {
                "typeError": "BOOLEAN"
            },
            "allowNull": true
        }
    ],
    "associations": [
        {
            "method": "hasMany",
            "associatedModel": "AgentAccounts",
            "foreign_key": "agentId",
            "source_key": "id",
            "as": "agentAccounts"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/agents/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/agents/:id"
        },
        {
            "method": "createModel",
            "url": "/api/agents"
        },
        {
            "method": "patchModel",
            "url": "/api/agents/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/agents/:id"
        },
        {
            "method": "getModels",
            "url": "/api/agents"
        }
    ],
    "name": "Agents"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('Agents', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            email: { type: Sequelize.STRING, unique: true, allowNull: false },
            isEmailVerified: { type: Sequelize.BOOLEAN, allowNull: true, defaultValue: false },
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
        await queryInterface.dropTable('Agents');
    }
};

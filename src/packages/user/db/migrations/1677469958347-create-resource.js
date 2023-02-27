/*
{
    "attributes": [
        {
            "Service": "User",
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
            "Service": "User",
            "column": "type",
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
                "api",
                "model",
                "file",
                "page"
            ],
            "default": "",
            "validations": {
                "typeError": "MIXED",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "attributes",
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
        }
    ],
    "associations": [
        {
            "method": "hasMany",
            "associatedModel": "PermissionGroupResources",
            "foreign_key": "permissionTableId",
            "source_key": "id",
            "as": "permissionGroupTables"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/resources/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/resources/:id"
        },
        {
            "method": "createModel",
            "url": "/api/resources"
        },
        {
            "method": "patchModel",
            "url": "/api/resources/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/resources/:id"
        },
        {
            "method": "getModels",
            "url": "/api/resources"
        }
    ],
    "name": "Resources"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('Resources', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            name: { type: Sequelize.STRING, allowNull: false },
            type: { type: Sequelize.ENUM('api', 'model', 'file', 'page'), allowNull: false },
            attributes: { type: Sequelize.JSON, allowNull: true },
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
        await queryInterface.dropTable('Resources');
    }
};

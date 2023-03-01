/*
{
    "attributes": [
        {
            "Service": "Messaging",
            "column": "placeHolder",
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
            "column": "variable",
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
        }
    ],
    "associations": [
        {
            "method": "hasMany",
            "associatedModel": "TemplateAnnotations",
            "foreign_key": "annotationId",
            "source_key": "id",
            "as": "templateAnnotations"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/annotations/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/annotations/:id"
        },
        {
            "method": "createModel",
            "url": "/api/annotations"
        },
        {
            "method": "patchModel",
            "url": "/api/annotations/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/annotations/:id"
        },
        {
            "method": "getModels",
            "url": "/api/annotations"
        }
    ],
    "name": "Annotations"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('Annotations', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            placeHolder: { type: Sequelize.STRING, allowNull: false },
            variable: { type: Sequelize.STRING, allowNull: false },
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
        await queryInterface.dropTable('Annotations');
    }
};

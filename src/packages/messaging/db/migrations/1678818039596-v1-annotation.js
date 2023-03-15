/*
{
    "attributes": [
        {
            "Service": "Messaging",
            "column": "placeholder",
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
        },
        {
            "Service": "Messaging",
            "column": "partnerAccountAgencyId",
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
'use strict'

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.removeColumn('Annotations', 'placeHolder')
        await queryInterface.addColumn('Annotations', 'placeholder', { type: Sequelize.STRING, allowNull: false })
        await queryInterface.addColumn('Annotations', 'partnerAccountAgencyId', {
            type: Sequelize.INTEGER,
            allowNull: false
        })
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn('Annotations', 'placeholder')
        await queryInterface.removeColumn('Annotations', 'partnerAccountAgencyId')
        await queryInterface.addColumn('Annotations', 'placeHolder', { type: Sequelize.STRING, allowNull: false })
    }
}

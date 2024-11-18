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
        }
    ],
    "associations": [],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/template_annotations/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/template_annotations/:id"
        },
        {
            "method": "createModel",
            "url": "/api/template_annotations"
        },
        {
            "method": "patchModel",
            "url": "/api/template_annotations/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/template_annotations/:id"
        },
        {
            "method": "getModels",
            "url": "/api/template_annotations"
        }
    ],
    "name": "TemplateAnnotations"
}
*/
'use strict'

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn('TemplateAnnotations', 'placeholder', {
            type: Sequelize.STRING,
            allowNull: false
        })
        await queryInterface.addColumn('TemplateAnnotations', 'variable', { type: Sequelize.STRING, allowNull: false })
        await queryInterface.removeColumn('TemplateAnnotations', 'templateId')
        await queryInterface.removeColumn('TemplateAnnotations', 'annotationId')
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn('TemplateAnnotations', 'placeholder')
        await queryInterface.removeColumn('TemplateAnnotations', 'variable')
        await queryInterface.addColumn('TemplateAnnotations', 'templateId', {
            type: Sequelize.INTEGER,
            allowNull: false
        })
        await queryInterface.addColumn('TemplateAnnotations', 'annotationId', {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
                model: 'Annotations',
                key: 'id'
            }
        })
    }
}

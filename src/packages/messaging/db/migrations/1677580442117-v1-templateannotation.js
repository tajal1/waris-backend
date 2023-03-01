/*
{
    "attributes": [
        {
            "Service": "Messaging",
            "column": "templeteId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "",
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
            "column": "templateAnotationId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "Annotations",
            "onDelete": "CASCADE",
            "onUpdate": "CASCADE",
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
            "associatedModel": "Templates",
            "foreignKey": "templateId",
            "sourceKey": "id",
            "as": "template"
        },
        {
            "method": "belongsTo",
            "associatedModel": "Annotations",
            "foreignKey": "annotationId",
            "sourceKey": "id",
            "as": "annotation"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/templates/:templateId/annotations/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/templates/:templateId/annotations/:id"
        },
        {
            "method": "createModel",
            "url": "/api/templates/:templateId/annotations"
        },
        {
            "method": "patchModel",
            "url": "/api/templates/:templateId/annotations/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/templates/:templateId/annotations/:id"
        },
        {
            "method": "getModels",
            "url": "/api/templates/:templateId/annotations"
        }
    ],
    "name": "TemplateAnnotations"
}
*/
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn('TemplateAnnotations', 'templeteId', {
            type: Sequelize.INTEGER,
            allowNull: false
        });
        await queryInterface.addColumn('TemplateAnnotations', 'templateAnotationId', {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
                model: 'Annotations',
                key: 'id'
            }
        });
        await queryInterface.removeColumn('TemplateAnnotations', 'placeholder');
        await queryInterface.removeColumn('TemplateAnnotations', 'variable');
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn('TemplateAnnotations', 'templeteId');
        await queryInterface.removeColumn('TemplateAnnotations', 'templateAnotationId');
        await queryInterface.addColumn('TemplateAnnotations', 'placeholder', {
            type: Sequelize.STRING,
            allowNull: false
        });
        await queryInterface.addColumn('TemplateAnnotations', 'variable', { type: Sequelize.STRING, allowNull: false });
    }
};

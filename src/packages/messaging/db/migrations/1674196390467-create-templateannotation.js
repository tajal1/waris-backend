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
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('TemplateAnnotations', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            placeholder: { type: Sequelize.STRING, allowNull: false },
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
        await queryInterface.dropTable('TemplateAnnotations');
    }
};

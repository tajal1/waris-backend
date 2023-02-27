/*
{
    "attributes": [
        {
            "Service": "Messaging",
            "column": "templateId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "Templates",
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
            "column": "roleId",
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
            "associatedModel": "Templates",
            "foreignKey": "templateId",
            "sourceKey": "id",
            "as": "template"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/templates/:templateId/access_roles/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/templates/:templateId/access_roles/:id"
        },
        {
            "method": "createModel",
            "url": "/api/templates/:templateId/access_roles"
        },
        {
            "method": "patchModel",
            "url": "/api/templates/:templateId/access_roles/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/templates/:templateId/access_roles/:id"
        },
        {
            "method": "getModels",
            "url": "/api/templates/:templateId/access_roles"
        }
    ],
    "name": "TemplateAccessRoles"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('TemplateAccessRoles', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            templateId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'Templates',
                    key: 'id'
                },
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE'
            },
            roleId: { type: Sequelize.INTEGER, allowNull: false },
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
        await queryInterface.dropTable('TemplateAccessRoles');
    }
};

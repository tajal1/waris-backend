/*
{
    "attributes": [
        {
            "Service": "Messaging",
            "column": "messageTemplateId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "MessageTemplates",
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
            "associatedModel": "MessageTemplates",
            "foreignKey": "messageTemplateId",
            "sourceKey": "id",
            "as": "messageTemplate"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/message_templates/:messageTemplateId/access_roles/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/message_templates/:messageTemplateId/access_roles/:id"
        },
        {
            "method": "createModel",
            "url": "/api/message_templates/:messageTemplateId/access_roles"
        },
        {
            "method": "patchModel",
            "url": "/api/message_templates/:messageTemplateId/access_roles/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/message_templates/:messageTemplateId/access_roles/:id"
        },
        {
            "method": "getModels",
            "url": "/api/message_templates/:messageTemplateId/access_roles"
        }
    ],
    "name": "MessageTemplateAccessRoles"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('MessageTemplateAccessRoles', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            messageTemplateId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'MessageTemplates',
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
        await queryInterface.dropTable('MessageTemplateAccessRoles');
    }
};

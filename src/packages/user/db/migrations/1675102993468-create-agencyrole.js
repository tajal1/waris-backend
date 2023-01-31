/*
{
    "attributes": [
        {
            "Service": "User",
            "column": "agencyId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "Agencies",
            "onDelete": "RESTRICT",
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
            "Service": "User",
            "column": "roleId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "Roles",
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
            "Service": "User",
            "column": "isDisabled",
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
                "typeError": "BOOLEAN",
                "required": "REQUIRED"
            },
            "allowNull": false
        }
    ],
    "associations": [
        {
            "method": "belongsTo",
            "associatedModel": "Agencies",
            "foreignKey": "agencyId",
            "sourceKey": "id",
            "as": "agency"
        },
        {
            "method": "belongsTo",
            "associatedModel": "Roles",
            "foreignKey": "roleId",
            "sourceKey": "id",
            "as": "role"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/agencies/:agencyId/roles/:roleId"
        },
        {
            "method": "updateModel",
            "url": "/api/agencies/:agencyId/roles/:roleId"
        },
        {
            "method": "createModel",
            "url": "/api/agencies/:agencyId/roles/:roleId"
        },
        {
            "method": "patchModel",
            "url": "/api/agencies/:agencyId/roles/:roleId"
        },
        {
            "method": "deleteModel",
            "url": "/api/agencies/:agencyId/roles/:roleId"
        },
        {
            "method": "getModels",
            "url": "/api/agencies/:agencyId/roles"
        }
    ],
    "name": "AgencyRoles"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('AgencyRoles', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            agencyId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'Agencies',
                    key: 'id'
                },
                onDelete: 'RESTRICT',
                onUpdate: 'CASCADE'
            },
            roleId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'Roles',
                    key: 'id'
                },
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE'
            },
            isDisabled: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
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
        await queryInterface.dropTable('AgencyRoles');
    }
};

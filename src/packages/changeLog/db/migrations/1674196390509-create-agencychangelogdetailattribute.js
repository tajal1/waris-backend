/*
{
    "attributes": [
        {
            "Service": "ChangeLog",
            "column": "agencyChangeLogDetailId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "AgencyChangeLogDetails",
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
            "Service": "ChangeLog",
            "column": "attribute",
            "type": "CHAR",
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
            "Service": "ChangeLog",
            "column": "oldData",
            "type": "CHAR",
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
            "Service": "ChangeLog",
            "column": "newData",
            "type": "CHAR",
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
            "method": "belongsTo",
            "associatedModel": "AgencyChangeLogDetails",
            "foreignKey": "agencyChangeLogDetailId",
            "sourceKey": "id",
            "as": "agencyChangeLogDetail"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/agency_change_log_details/:agencyChangeLogDetailId/attributes/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/agency_change_log_details/:agencyChangeLogDetailId/attributes/:id"
        },
        {
            "method": "createModel",
            "url": "/api/agency_change_log_details/:agencyChangeLogDetailId/attributes"
        },
        {
            "method": "patchModel",
            "url": "/api/agency_change_log_details/:agencyChangeLogDetailId/attributes/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/agency_change_log_details/:agencyChangeLogDetailId/attributes/:id"
        },
        {
            "method": "getModels",
            "url": "/api/agency_change_log_details/:agencyChangeLogDetailId/attributes"
        }
    ],
    "name": "AgencyChangeLogDetailAttributes"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('AgencyChangeLogDetailAttributes', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            agencyChangeLogDetailId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'AgencyChangeLogDetails',
                    key: 'id'
                },
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE'
            },
            attribute: { type: Sequelize.STRING, allowNull: false },
            oldData: { type: Sequelize.STRING, allowNull: false },
            newData: { type: Sequelize.STRING, allowNull: false },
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
        await queryInterface.dropTable('AgencyChangeLogDetailAttributes');
    }
};

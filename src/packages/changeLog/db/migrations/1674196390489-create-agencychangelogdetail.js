/*
{
    "attributes": [
        {
            "Service": "ChangeLog",
            "column": "agencyChangeLogId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "AgencyChangeLogs",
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
            "column": "service",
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
            "column": "model",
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
            "column": "modelId",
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
        },
        {
            "Service": "ChangeLog",
            "column": "logTimeStamp",
            "type": "DATETIME",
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
                "typeError": "DATE",
                "required": "REQUIRED"
            },
            "allowNull": false
        }
    ],
    "associations": [
        {
            "method": "hasMany",
            "associatedModel": "AgencyChangeLogDetailAttributes",
            "foreign_key": "agencyChangeLogDetailId",
            "source_key": "id",
            "as": "agencyChangeLogDetailAttributes"
        },
        {
            "method": "belongsTo",
            "associatedModel": "AgencyChangeLogs",
            "foreignKey": "agencyChangeLogId",
            "sourceKey": "id",
            "as": "agencyChangeLog"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/agency_change_logs/:agencyChangeLogId/details/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/agency_change_logs/:agencyChangeLogId/details/:id"
        },
        {
            "method": "createModel",
            "url": "/api/agency_change_logs/:agencyChangeLogId/details"
        },
        {
            "method": "patchModel",
            "url": "/api/agency_change_logs/:agencyChangeLogId/details/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/agency_change_logs/:agencyChangeLogId/details/:id"
        },
        {
            "method": "getModels",
            "url": "/api/agency_change_logs/:agencyChangeLogId/details"
        }
    ],
    "name": "AgencyChangeLogDetails"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('AgencyChangeLogDetails', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            agencyChangeLogId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'AgencyChangeLogs',
                    key: 'id'
                },
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE'
            },
            service: { type: Sequelize.STRING, allowNull: false },
            model: { type: Sequelize.STRING, allowNull: false },
            modelId: { type: Sequelize.INTEGER, allowNull: false },
            logTimeStamp: { type: Sequelize.DATE, allowNull: false },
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
        await queryInterface.dropTable('AgencyChangeLogDetails');
    }
};

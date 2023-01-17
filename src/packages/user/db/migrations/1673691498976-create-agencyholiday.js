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
            "enumOrSetValues": "",
            "default": "",
            "validations": {},
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "startDate",
            "type": "DATE",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {},
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "startTime",
            "type": "DATETIME",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {},
            "allowNull": true
        },
        {
            "Service": "User",
            "column": "endTime",
            "type": "DATETIME",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {},
            "allowNull": true
        },
        {
            "Service": "User",
            "column": "isAllDay",
            "type": "TINYINT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "TRUE",
            "validations": {},
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "repeat",
            "type": "ENUM",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": [
                "never",
                "day",
                "week",
                "month",
                "year"
            ],
            "default": "never",
            "validations": {
                "typeError": "MIXED",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "repeatCycle",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "1",
            "validations": {},
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "endDate",
            "type": "DATE",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {},
            "allowNull": true
        }
    ],
    "associations": [
        {
            "method": "belongsTo",
            "associatedModel": "Agencies",
            "foreignKey": "agencyId",
            "sourceKey": "id",
            "as": "agency"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/agencies/:agencyId/holIdays/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/agencies/:agencyId/holIdays/:id"
        },
        {
            "method": "createModel",
            "url": "/api/agencies/:agencyId/holIdays"
        },
        {
            "method": "patchModel",
            "url": "/api/agencies/:agencyId/holIdays/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/agencies/:agencyId/holIdays/:id"
        },
        {
            "method": "getModels",
            "url": "/api/agencies/:agencyId/holIdays"
        }
    ],
    "name": "AgencyHolidays"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('AgencyHolidays', {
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
                }
            },
            startDate: { type: Sequelize.DATE, allowNull: false },
            startTime: { type: Sequelize.DATE, allowNull: true },
            endTime: { type: Sequelize.DATE, allowNull: true },
            isAllDay: { type: Sequelize.BOOLEAN, allowNull: false },
            repeat: { type: Sequelize.ENUM('NEVER', 'DAY', 'WEEK', 'MONTH', 'YEAR'), allowNull: false },
            repeatCycle: { type: Sequelize.INTEGER, allowNull: false },
            endDate: { type: Sequelize.DATE, allowNull: true },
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
        await queryInterface.dropTable('AgencyHolidays');
    }
};

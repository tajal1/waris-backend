/*
{
    "attributes": [
        {
            "Service": "Job",
            "column": "jobProgressId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "JobProgresses",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "Job",
            "column": "contractType",
            "type": "ENUM",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": [
                "fulltime",
                "contract",
                "dispatch",
                "subcontracting"
            ],
            "default": "",
            "validations": {
                "typeError": "MIXED",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "Job",
            "column": "contractOpsType",
            "type": "ENUM",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": [
                "intro",
                "innom",
                "re-outsource",
                "planning-orders",
                "others"
            ],
            "default": "",
            "validations": {
                "typeError": "MIXED",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "Job",
            "column": "contractDate",
            "type": "DATE",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "typeError": "DATE",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "Job",
            "column": "opsPeriodStart",
            "type": "BIGINT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "typeError": "DATE",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "Job",
            "column": "opsPeriodEnd",
            "type": "BIGINT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "typeError": "DATE"
            },
            "allowNull": false
        },
        {
            "Service": "Job",
            "column": "isFortyDayPriorAlert",
            "type": "TINYINT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "FALSE",
            "validations": {
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "Job",
            "column": "alertDate",
            "type": "DATE",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "typeError": "DATE"
            },
            "allowNull": true
        },
        {
            "Service": "Job",
            "column": "rewardUnit",
            "type": "ENUM",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": [
                "annual",
                "monthly",
                "daily",
                "hourly"
            ],
            "default": "",
            "validations": {
                "typeError": "MIXED",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "Job",
            "column": "rewardUnitRemarks",
            "type": "VARCHAR",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "max": 1000
            },
            "allowNull": true
        },
        {
            "Service": "Job",
            "column": "rewardPrice",
            "type": "FLOAT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "typeError": "NUMBER",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "Job",
            "column": "manHoursUnit",
            "type": "VARCHAR",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "Job",
            "column": "manHours",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "typeError": "NUMBER",
                "required": "REQUIRED",
                "max": 3
            },
            "allowNull": false
        },
        {
            "Service": "Job",
            "column": "opsDetails",
            "type": "TEXT",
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
            "Service": "Job",
            "column": "isExpensePayment",
            "type": "TINYINT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "Job",
            "column": "businessMemo",
            "type": "TEXT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "max": 1000
            },
            "allowNull": true
        },
        {
            "Service": "Job",
            "column": "shouldCheckOpsReport",
            "type": "TINYINT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "Job",
            "column": "isNoWithholdingTax",
            "type": "TINYINT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "Job",
            "column": "isDirectEmployment",
            "type": "TINYINT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "Job",
            "column": "isPhysicalWork",
            "type": "TINYINT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "Job",
            "column": "billingMemo",
            "type": "TEXT",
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
            "Service": "Job",
            "column": "isBelowSixMonthsWork",
            "type": "TINYINT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "Job",
            "column": "cannotRetireUntilDate",
            "type": "DATE",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "typeError": "DATE"
            },
            "allowNull": true
        },
        {
            "Service": "Job",
            "column": "retirementDate",
            "type": "DATE",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "typeError": "DATE"
            },
            "allowNull": true
        }
    ],
    "associations": [
        {
            "method": "belongsTo",
            "associatedModel": "JobProgresses",
            "foreignKey": "jobProgressId",
            "sourceKey": "id",
            "as": "jobProgress"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/job_progresses/:jobProgressId/contracts/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/job_progresses/:jobProgressId/contracts/:id"
        },
        {
            "method": "createModel",
            "url": "/api/job_progresses/:jobProgressId/contracts"
        },
        {
            "method": "patchModel",
            "url": "/api/job_progresses/:jobProgressId/contracts/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/job_progresses/:jobProgressId/contracts/:id"
        },
        {
            "method": "getModels",
            "url": "/api/job_progresses/:jobProgressId/contracts"
        }
    ],
    "name": "Contracts"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('Contracts', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            jobProgressId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'JobProgresses',
                    key: 'id'
                }
            },
            contractType: {
                type: Sequelize.ENUM('FULLTIME', 'CONTRACT', 'DISPATCH', 'SUBCONTRACTING'),
                allowNull: false
            },
            contractOpsType: {
                type: Sequelize.ENUM('INTRO', 'INNOM', 'RE-OUTSOURCE', 'PLANNING-ORDERS', 'OTHERS'),
                allowNull: false
            },
            contractDate: { type: Sequelize.DATE, allowNull: false },
            opsPeriodStart: { type: Sequelize.BIGINT, allowNull: false },
            opsPeriodEnd: { type: Sequelize.BIGINT, allowNull: false },
            isFortyDayPriorAlert: { type: Sequelize.BOOLEAN, allowNull: false },
            alertDate: { type: Sequelize.DATE, allowNull: true },
            rewardUnit: { type: Sequelize.ENUM('ANNUAL', 'MONTHLY', 'DAILY', 'HOURLY'), allowNull: false },
            rewardUnitRemarks: { type: Sequelize.STRING, allowNull: true },
            rewardPrice: { type: Sequelize.FLOAT, allowNull: false },
            manHoursUnit: { type: Sequelize.STRING, allowNull: false },
            manHours: { type: Sequelize.INTEGER, allowNull: false },
            opsDetails: { type: Sequelize.TEXT, allowNull: true },
            isExpensePayment: { type: Sequelize.BOOLEAN, allowNull: false },
            businessMemo: { type: Sequelize.TEXT, allowNull: true },
            shouldCheckOpsReport: { type: Sequelize.BOOLEAN, allowNull: false },
            isNoWithholdingTax: { type: Sequelize.BOOLEAN, allowNull: false },
            isDirectEmployment: { type: Sequelize.BOOLEAN, allowNull: false },
            isPhysicalWork: { type: Sequelize.BOOLEAN, allowNull: false },
            billingMemo: { type: Sequelize.TEXT, allowNull: true },
            isBelowSixMonthsWork: { type: Sequelize.BOOLEAN, allowNull: false },
            cannotRetireUntilDate: { type: Sequelize.DATE, allowNull: true },
            retirementDate: { type: Sequelize.DATE, allowNull: true },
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
        await queryInterface.dropTable('Contracts');
    }
};

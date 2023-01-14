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
            "validations": {
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "salesAgentAccountAgencyId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "AgentAccountAgencies",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "companyName",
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
                "required": "REQUIRED",
                "max": 50
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "companyNameFurigana",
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
                "required": "REQUIRED",
                "max": 50
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "clientUId",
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
            "Service": "User",
            "column": "salesforceId",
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
                "max": 50
            },
            "allowNull": true
        },
        {
            "Service": "User",
            "column": "companyURL",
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
                "max": 2000
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "clientSourceName",
            "type": "ENUM",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": [
                "others",
                "seminar_events",
                "referral",
                "waris",
                "media",
                "internet",
                "ad",
                "call"
            ],
            "default": "",
            "validations": {
                "typeError": "MIXED",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "clientSourceComment",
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
            "Service": "User",
            "column": "isIntroducedByPartnerAgency",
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
            "Service": "User",
            "column": "introducingPartnerAgency",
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
                "max": 50
            },
            "allowNull": true
        },
        {
            "Service": "User",
            "column": "companyOverview",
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
            "Service": "User",
            "column": "companySlogan",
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
            "Service": "User",
            "column": "zipCode",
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
                "typeError": "NUMBER",
                "required": "REQUIRED",
                "max": 7
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "address",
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
            "Service": "User",
            "column": "estYear",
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
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "numberOfEmployees",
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
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "capital",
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
                "typeError": "NUMBER",
                "max": 15
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "stockMarket",
            "type": "ENUM",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": false,
            "fkReference": "",
            "enumOrSetValues": [
                "non_listing",
                "prime",
                "standard",
                "growth",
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
            "Service": "User",
            "column": "lastYearSales",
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
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "industryMajor",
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
            "Service": "User",
            "column": "industryMinor",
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
            "Service": "User",
            "column": "phone",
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
                "typeError": "NUMBER",
                "required": "REQUIRED",
                "max": 15
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "contactPreferenceNote",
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
            "Service": "User",
            "column": "monthEndDay",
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
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "monthlyInvoiceDeadline",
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
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "paymentMethod",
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
            "Service": "User",
            "column": "monthlyPaymentDate",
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
                "typeError": "DATE",
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "paymentRemark",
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
            "Service": "User",
            "column": "isDisabled",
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
            "Service": "User",
            "column": "createdAt",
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
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "authorAgentAccountAgencyId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "AgentAccountAgencies",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "User",
            "column": "updatedAt",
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
            "Service": "User",
            "column": "lastUpdateAgentAccountAgencyId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "AgentAccountAgencies",
            "enumOrSetValues": "",
            "default": "",
            "validations": {
                "required": "REQUIRED"
            },
            "allowNull": false
        }
    ],
    "associations": [
        {
            "method": "hasMany",
            "associatedModel": "AgencyClientContacts",
            "foreign_key": "agencyClientId",
            "source_key": "id",
            "as": "agencyClientContacts"
        },
        {
            "method": "hasMany",
            "associatedModel": "AgencyClientMemos",
            "foreign_key": "agencyClientId",
            "source_key": "id",
            "as": "agencyClientMemos"
        },
        {
            "method": "hasMany",
            "associatedModel": "MeetingSchedules",
            "foreign_key": "agencyClientId",
            "source_key": "id",
            "as": "meetingSchedules"
        },
        {
            "method": "belongsTo",
            "associatedModel": "Agencies",
            "foreignKey": "agencyId",
            "sourceKey": "id",
            "as": "agency"
        },
        {
            "method": "belongsTo",
            "associatedModel": "AgentAccountAgencies",
            "foreignKey": "salesAgentAccountAgencyId",
            "sourceKey": "id",
            "as": "salesAgentAccountAgency"
        },
        {
            "method": "belongsTo",
            "associatedModel": "AgentAccountAgencies",
            "foreignKey": "authorAgentAccountAgencyId",
            "sourceKey": "id",
            "as": "authorAgentAccountAgency"
        },
        {
            "method": "belongsTo",
            "associatedModel": "AgentAccountAgencies",
            "foreignKey": "lastUpdateAgentAccountAgencyId",
            "sourceKey": "id",
            "as": "lastUpdateAgentAccountAgency"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/agencies/:agencyId/clients/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/agencies/:agencyId/clients/:id"
        },
        {
            "method": "createModel",
            "url": "/api/agencies/:agencyId/clients"
        },
        {
            "method": "patchModel",
            "url": "/api/agencies/:agencyId/clients/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/agencies/:agencyId/clients/:id"
        },
        {
            "method": "getModels",
            "url": "/api/agencies/:agencyId/clients"
        }
    ],
    "name": "AgencyClients"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('AgencyClients', {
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
            salesAgentAccountAgencyId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'AgentAccountAgencies',
                    key: 'id'
                }
            },
            companyName: { type: Sequelize.STRING, allowNull: false },
            companyNameFurigana: { type: Sequelize.STRING, allowNull: false },
            clientUId: { type: Sequelize.STRING, allowNull: false },
            salesforceId: { type: Sequelize.STRING, allowNull: true },
            companyURL: { type: Sequelize.STRING, allowNull: false },
            clientSourceName: {
                type: Sequelize.ENUM(
                    'OTHERS',
                    'SEMINAR_EVENTS',
                    'REFERRAL',
                    'WARIS',
                    'MEDIA',
                    'INTERNET',
                    'AD',
                    'CALL'
                ),
                allowNull: false
            },
            clientSourceComment: { type: Sequelize.TEXT, allowNull: true },
            isIntroducedByPartnerAgency: { type: Sequelize.BOOLEAN, allowNull: false },
            introducingPartnerAgency: { type: Sequelize.STRING, allowNull: true },
            companyOverview: { type: Sequelize.STRING, allowNull: false },
            companySlogan: { type: Sequelize.STRING, allowNull: false },
            zipCode: { type: Sequelize.STRING, allowNull: false },
            address: { type: Sequelize.STRING, allowNull: false },
            estYear: { type: Sequelize.DATE, allowNull: false },
            numberOfEmployees: { type: Sequelize.INTEGER, allowNull: false },
            capital: { type: Sequelize.STRING, allowNull: false },
            stockMarket: {
                type: Sequelize.ENUM('NON_LISTING', 'PRIME', 'STANDARD', 'GROWTH', 'OTHERS'),
                allowNull: false
            },
            lastYearSales: { type: Sequelize.INTEGER, allowNull: false },
            industryMajor: { type: Sequelize.STRING, allowNull: false },
            industryMinor: { type: Sequelize.STRING, allowNull: false },
            phone: { type: Sequelize.STRING, allowNull: false },
            contactPreferenceNote: { type: Sequelize.TEXT, allowNull: true },
            monthEndDay: { type: Sequelize.INTEGER, allowNull: false },
            monthlyInvoiceDeadline: { type: Sequelize.INTEGER, allowNull: false },
            paymentMethod: { type: Sequelize.STRING, allowNull: false },
            monthlyPaymentDate: { type: Sequelize.STRING, allowNull: false },
            paymentRemark: { type: Sequelize.STRING, allowNull: false },
            isDisabled: { type: Sequelize.BOOLEAN, allowNull: false },
            createdAt: { type: Sequelize.DATE, allowNull: false },
            authorAgentAccountAgencyId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'AgentAccountAgencies',
                    key: 'id'
                }
            },
            updatedAt: { type: Sequelize.DATE, allowNull: false },
            lastUpdateAgentAccountAgencyId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'AgentAccountAgencies',
                    key: 'id'
                }
            },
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
        await queryInterface.dropTable('AgencyClients');
    }
};

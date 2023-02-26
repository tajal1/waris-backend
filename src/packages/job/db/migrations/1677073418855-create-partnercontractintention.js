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
            "Service": "Job",
            "column": "partnerAccountAgencyId",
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
            "Service": "Job",
            "column": "opsPeriodStart",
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
        },
        {
            "Service": "Job",
            "column": "opsPeriodEnd",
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
        },
        {
            "Service": "Job",
            "column": "isIntended",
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
                "typeError": "BOOLEAN"
            },
            "allowNull": false
        }
    ],
    "associations": [
        {
            "method": "hasOne",
            "associatedModel": "Contracts",
            "foreign_key": "partnerContractIntentionId",
            "source_key": "id",
            "as": "contract"
        },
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
            "url": "/api/partner_contract_intentions/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/partner_contract_intentions/:id"
        },
        {
            "method": "createModel",
            "url": "/api/partner_contract_intentions"
        },
        {
            "method": "patchModel",
            "url": "/api/partner_contract_intentions/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/partner_contract_intentions/:id"
        },
        {
            "method": "getModels",
            "url": "/api/partner_contract_intentions"
        }
    ],
    "name": "PartnerContractIntentions"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('PartnerContractIntentions', {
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
                },
                onDelete: 'RESTRICT',
                onUpdate: 'CASCADE'
            },
            partnerAccountAgencyId: { type: Sequelize.INTEGER, allowNull: false },
            opsPeriodStart: { type: Sequelize.DATE, allowNull: false },
            opsPeriodEnd: { type: Sequelize.DATE, allowNull: false },
            isIntended: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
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
        await queryInterface.dropTable('PartnerContractIntentions');
    }
};

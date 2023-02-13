/*
{
    "attributes": [
        {
            "Service": "User",
            "column": "domain",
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
                "required": "REQUIRED",
                "max": 2000
            },
            "allowNull": false
        }
    ],
    "associations": [
        {
            "method": "hasMany",
            "associatedModel": "PartnerAccountAgencies",
            "foreign_key": "agencyId",
            "source_key": "id",
            "as": "partnerAccountAgencies"
        },
        {
            "method": "hasMany",
            "associatedModel": "PartnerAccountResumeAgencies",
            "foreign_key": "agencyId",
            "source_key": "id",
            "as": "partnerAccountResumeAgencies"
        },
        {
            "method": "hasMany",
            "associatedModel": "AgencyClients",
            "foreign_key": "agencyId",
            "source_key": "id",
            "as": "agencyClients"
        },
        {
            "method": "hasMany",
            "associatedModel": "AgentAccountAgencies",
            "foreign_key": "agencyId",
            "source_key": "id",
            "as": "agentAccountAgencies"
        },
        {
            "method": "hasMany",
            "associatedModel": "AgencyRolePermissions",
            "foreign_key": "agencyId",
            "source_key": "id",
            "as": "agencyRolePermission"
        },
        {
            "method": "hasMany",
            "associatedModel": "AgencyHolidays",
            "foreign_key": "agencyId",
            "source_key": "id",
            "as": "agencyHolidays"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/agencies/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/agencies/:id"
        },
        {
            "method": "createModel",
            "url": "/api/agencies"
        },
        {
            "method": "patchModel",
            "url": "/api/agencies/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/agencies/:id"
        },
        {
            "method": "getModels",
            "url": "/api/agencies"
        }
    ],
    "name": "Agencies"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('Agencies', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            domain: { type: Sequelize.STRING, allowNull: false },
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
        await queryInterface.dropTable('Agencies');
    }
};

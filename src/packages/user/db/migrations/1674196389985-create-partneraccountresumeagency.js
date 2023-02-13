/*
{
    "attributes": [
        {
            "Service": "User",
            "column": "partnerAccountResumeId",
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
            "Service": "User",
            "column": "agencyId",
            "type": "INT",
            "length": null,
            "autoIncrement": false,
            "unique": false,
            "primaryKey": false,
            "foreignKey": true,
            "fkReference": "Agencies",
            "onDelete": "CASCADE",
            "onUpdate": "CASCADE",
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
            "associatedModel": "Agencies",
            "foreignKey": "agencyId",
            "sourceKey": "id",
            "as": "agency"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/agencies/:agencyId/partner_account_resumes/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/agencies/:agencyId/partner_account_resumes/:id"
        },
        {
            "method": "createModel",
            "url": "/api/agencies/:agencyId/partner_account_resumes"
        },
        {
            "method": "patchModel",
            "url": "/api/agencies/:agencyId/partner_account_resumes/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/agencies/:agencyId/partner_account_resumes/:id"
        },
        {
            "method": "getModels",
            "url": "/api/agencies/:agencyId/partner_account_resumes"
        }
    ],
    "name": "PartnerAccountResumeAgencies"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('PartnerAccountResumeAgencies', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            partnerAccountResumeId: { type: Sequelize.INTEGER, allowNull: false },
            agencyId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'Agencies',
                    key: 'id'
                },
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE'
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
        await queryInterface.dropTable('PartnerAccountResumeAgencies');
    }
};

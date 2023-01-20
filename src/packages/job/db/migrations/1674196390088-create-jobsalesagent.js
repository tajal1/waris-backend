/*
{
    "attributes": [
        {
            "Service": "Job",
            "column": "jobId",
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
                "required": "REQUIRED"
            },
            "allowNull": false
        },
        {
            "Service": "Job",
            "column": "agentAccountAgencyId",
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
    "associations": [],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/job_sales_agents/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/job_sales_agents/:id"
        },
        {
            "method": "createModel",
            "url": "/api/job_sales_agents"
        },
        {
            "method": "patchModel",
            "url": "/api/job_sales_agents/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/job_sales_agents/:id"
        },
        {
            "method": "getModels",
            "url": "/api/job_sales_agents"
        }
    ],
    "name": "JobSalesAgents"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('JobSalesAgents', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            jobId: { type: Sequelize.STRING, allowNull: false },
            agentAccountAgencyId: { type: Sequelize.INTEGER, allowNull: false },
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
        await queryInterface.dropTable('JobSalesAgents');
    }
};

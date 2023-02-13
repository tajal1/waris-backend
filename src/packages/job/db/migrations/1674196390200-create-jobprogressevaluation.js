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
            "Service": "Job",
            "column": "date",
            "type": "DATE",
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
                "typeError": "DATE"
            },
            "allowNull": true
        },
        {
            "Service": "Job",
            "column": "filter",
            "type": "TEXT",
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
            "column": "evaluation",
            "type": "TEXT",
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
            "associatedModel": "JobProgresses",
            "foreignKey": "jobProgressId",
            "sourceKey": "id",
            "as": "jobProgress"
        }
    ],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/job_progresses/:jobProgressId/evaluations/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/job_progresses/:jobProgressId/evaluations/:id"
        },
        {
            "method": "createModel",
            "url": "/api/job_progresses/:jobProgressId/evaluations"
        },
        {
            "method": "patchModel",
            "url": "/api/job_progresses/:jobProgressId/evaluations/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/job_progresses/:jobProgressId/evaluations/:id"
        },
        {
            "method": "getModels",
            "url": "/api/job_progresses/:jobProgressId/evaluations"
        }
    ],
    "name": "JobProgressEvaluations"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('JobProgressEvaluations', {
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
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE'
            },
            date: { type: Sequelize.DATE, allowNull: true },
            filter: { type: Sequelize.TEXT, allowNull: false },
            evaluation: { type: Sequelize.TEXT, allowNull: false },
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
        await queryInterface.dropTable('JobProgressEvaluations');
    }
};

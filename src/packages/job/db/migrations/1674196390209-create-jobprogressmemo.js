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
            "column": "remarks",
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
            "url": "/api/job_progresses/:jobProgressId/memos/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/job_progresses/:jobProgressId/memos/:id"
        },
        {
            "method": "createModel",
            "url": "/api/job_progresses/:jobProgressId/memos"
        },
        {
            "method": "patchModel",
            "url": "/api/job_progresses/:jobProgressId/memos/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/job_progresses/:jobProgressId/memos/:id"
        },
        {
            "method": "getModels",
            "url": "/api/job_progresses/:jobProgressId/memos"
        }
    ],
    "name": "JobProgressMemos"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('JobProgressMemos', {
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
            remarks: { type: Sequelize.TEXT, allowNull: false },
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
        await queryInterface.dropTable('JobProgressMemos');
    }
};

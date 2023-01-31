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
        },
        {
            "Service": "Job",
            "column": "timeStamp",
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

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn('JobProgressMemos', 'agentAccountAgencyId', {
            type: Sequelize.INTEGER,
            allowNull: false
        });
        await queryInterface.addColumn('JobProgressMemos', 'timeStamp', {
            type: Sequelize.DATE,
            allowNull: false,
            defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
        });
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn('JobProgressMemos', 'agentAccountAgencyId');
        await queryInterface.removeColumn('JobProgressMemos', 'timeStamp');
    }
};

/*
{
    "attributes": [
        {
            "Service": "User",
            "column": "name",
            "type": "CHAR",
            "length": 128,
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
                "max": 128
            },
            "allowNull": false
        }
    ],
    "associations": [],
    "routes": [
        {
            "method": "getModel",
            "url": "/api/educational_degrees/:id"
        },
        {
            "method": "updateModel",
            "url": "/api/educational_degrees/:id"
        },
        {
            "method": "createModel",
            "url": "/api/educational_degrees"
        },
        {
            "method": "patchModel",
            "url": "/api/educational_degrees/:id"
        },
        {
            "method": "deleteModel",
            "url": "/api/educational_degrees/:id"
        },
        {
            "method": "getModels",
            "url": "/api/educational_degrees"
        }
    ],
    "name": "EducationalDegrees"
}
*/
'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('EducationalDegrees', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            name: { type: Sequelize.STRING, allowNull: false },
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
        await queryInterface.dropTable('EducationalDegrees');
    }
};

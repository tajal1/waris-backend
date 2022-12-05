'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('AgencyJobActionSettings', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            srcJobProgressStageStateId: {
                type: Sequelize.INTEGER,
                allowNull: false
                // references: {
                //     model: 'AgencyJobProgressStageStates',
                //     key: 'id'
                // }
            },
            jobActionSettingGroupId: {
                type: Sequelize.INTEGER,
                allowNull: false
                // references: {
                //     model: 'AgencyJobActionSettingGroups',
                //     key: 'id'
                // }
            },
            name: {
                type: Sequelize.STRING,
                allowNull: true
            },
            type: {
                type: Sequelize.STRING,
                allowNull: true
            },
            description: {
                type: Sequelize.STRING,
                allowNull: true
            },
            isNotChoiseble: {
                type: Sequelize.INTEGER,
                allowNull: false,
                defaultValue: false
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
        await queryInterface.dropTable('AgencyJobActionSettings');
    }
};

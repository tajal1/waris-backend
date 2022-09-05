'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('Jobs', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            agencyClientId: { type: Sequelize.INTEGER, isRequired: true },
            noSqlId: { type: Sequelize.STRING, isRequired: false },
            authorAgentAccountAgencyId: { type: Sequelize.INTEGER, isRequired: true },
            updatedAt: { type: Sequelize.DATE, isRequired: true },
            lastUpdateAgentAccountAgencyId: { type: Sequelize.STRING, isRequired: true },
            jobUID: { type: Sequelize.STRING, isRequired: true },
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
        await queryInterface.dropTable('Jobs');
    }
};

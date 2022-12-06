'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.dropTable('Jobs');
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.createTable('Jobs', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            agencyId: { type: Sequelize.INTEGER, allowNull: true },
            agencyClientId: { type: Sequelize.INTEGER, allowNull: false },
            noSqlId: { type: Sequelize.STRING, allowNull: true },
            authorAgentAccountAgencyId: { type: Sequelize.INTEGER, allowNull: false },
            lastUpdateAgentAccountAgencyId: { type: Sequelize.STRING, allowNull: false },
            jobUID: { type: Sequelize.STRING, allowNull: false },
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
    }
};

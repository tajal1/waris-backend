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
            agencyClientId: { type: Sequelize.INTEGER, allowNull: false },
            noSqlId: { type: Sequelize.STRING, allowNull: true },
            authorAgentAccountAgencyId: { type: Sequelize.INTEGER, allowNull: false },
            updatedAt: { type: Sequelize.DATE, allowNull: false },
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
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.dropTable('Jobs');
    }
};

'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.changeColumn('JobSalesAgents', 'jobId', { type: Sequelize.STRING, allowNull: false });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.changeColumn('JobSalesAgents', 'jobId', { type: Sequelize.INTEGER, allowNull: false });
    }
};

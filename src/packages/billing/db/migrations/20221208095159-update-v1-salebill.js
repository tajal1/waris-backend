'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn('SaleBills', 'jobId', { type: Sequelize.INTEGER, allowNull: false });
        await queryInterface.addColumn('SaleBills', 'agencyId', { type: Sequelize.INTEGER, allowNull: false });
        await queryInterface.addColumn('SaleBills', 'invoiceTitle', { type: Sequelize.STRING, allowNull: false });
        await queryInterface.removeColumn('SaleBills', 'isMonthConfirmed');
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn('SaleBills', 'expAmount');
        await queryInterface.removeColumn('SaleBills', 'agencyId');
        await queryInterface.removeColumn('SaleBills', 'invoiceTitle');
        await queryInterface.addColumn('SaleBills', 'isMonthConfirmed', { type: Sequelize.INTEGER, allowNull: false });
    }
};

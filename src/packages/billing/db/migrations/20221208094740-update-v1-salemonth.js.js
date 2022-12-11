'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn('SaleMonths', 'expAmount', {
            type: Sequelize.INTEGER,
            allowNull: false
        });
        await queryInterface.changeColumn('SaleMonths', 'billAmount', { type: Sequelize.INTEGER, allowNull: false });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn('SaleMonths', 'expAmount');
        await queryInterface.changeColumn('SaleMonths', 'billAmount', { type: Sequelize.STRING, allowNull: false });
    }
};

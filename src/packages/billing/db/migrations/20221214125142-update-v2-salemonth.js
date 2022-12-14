'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.changeColumn('SaleMonths', 'expectedBillingDate', {
            type: Sequelize.INTEGER.UNSIGNED,
            allowNull: false
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.changeColumn('SaleMonths', 'expectedBillingDate', {
            type: Sequelize.DATE,
            allowNull: false
        });
    }
};

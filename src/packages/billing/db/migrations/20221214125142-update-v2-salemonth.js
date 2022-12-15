'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.changeColumn('SaleMonths', 'expectedBillingDate', {
            type: Sequelize.INTEGER.UNSIGNED,
            allowNull: false
        });
        await queryInterface.addColumn('SaleMonths', 'isProcessed', {
            type: Sequelize.BOOLEAN,
            allowNull: false,
            defaultValue: false
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.changeColumn('SaleMonths', 'expectedBillingDate', {
            type: Sequelize.DATE,
            allowNull: false
        });
        await queryInterface.removeColumn('SaleMonths', 'isProcessed');
    }
};

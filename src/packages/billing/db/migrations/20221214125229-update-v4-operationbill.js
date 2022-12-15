'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.changeColumn('OperationBills', 'filingDate', {
            type: Sequelize.INTEGER.UNSIGNED,
            allowNull: false
        });
        await queryInterface.changeColumn('OperationBills', 'opsPeriodStart', {
            type: Sequelize.INTEGER.UNSIGNED,
            allowNull: false
        });
        await queryInterface.changeColumn('OperationBills', 'opsPeriodEnd', {
            type: Sequelize.INTEGER.UNSIGNED,
            allowNull: false
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.changeColumn('OperationBills', 'filingDate', {
            type: Sequelize.DATE,
            allowNull: false
        });
        await queryInterface.changeColumn('OperationBills', 'opsPeriodStart', {
            type: Sequelize.DATE,
            allowNull: false
        });
        await queryInterface.changeColumn('OperationBills', 'opsPeriodEnd', {
            type: Sequelize.DATE,
            allowNull: false
        });
    }
};

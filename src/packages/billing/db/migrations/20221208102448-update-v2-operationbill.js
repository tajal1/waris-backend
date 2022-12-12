'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn('OperationBills', 'agencyClientId', {
            type: Sequelize.INTEGER,
            allowNull: false
        });
        await queryInterface.addColumn('OperationBills', 'operationBillUID', {
            type: Sequelize.STRING,
            allowNull: false
        });
        await queryInterface.addColumn('OperationBills', 'withholdingTaxRates', {
            type: Sequelize.STRING,
            allowNull: true
        });
        await queryInterface.addColumn('OperationBills', 'file', {
            type: Sequelize.STRING,
            allowNull: true
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn('OperationBills', 'agencyClientId');
        await queryInterface.removeColumn('OperationBills', 'operationBillUID');
        await queryInterface.removeColumn('OperationBills', 'withholdingTaxRates');
        await queryInterface.removeColumn('OperationBills', 'file');
    }
};

'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn('OperationBillItems', 'type', { type: Sequelize.STRING, allowNull: false });
        await queryInterface.addColumn('OperationBillItems', 'isTaxedUnitPrice', {
            type: Sequelize.BOOLEAN,
            allowNull: false
        });
        await queryInterface.addColumn('OperationBillItems', 'taxRate', { type: Sequelize.INTEGER, allowNull: false });
        await queryInterface.addColumn('OperationBillItems', 'tax', { type: Sequelize.INTEGER, allowNull: false });
        await queryInterface.changeColumn('OperationBillItems', 'unitPrice', {
            type: Sequelize.INTEGER,
            allowNull: false
        });
        await queryInterface.removeColumn('OperationBillItems', 'consumptionTax');
        await queryInterface.removeColumn('OperationBillItems', 'withholdingTax');
        await queryInterface.removeColumn('OperationBillItems', 'texedPrice');
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn('OperationBillItems', 'type');
        await queryInterface.removeColumn('OperationBillItems', 'isTaxedUnitPrice');
        await queryInterface.removeColumn('OperationBillItems', 'taxRate');
        await queryInterface.removeColumn('OperationBillItems', 'tax');
        await queryInterface.changeColumn('OperationBillItems', 'unitPrice', {
            type: Sequelize.STRING,
            allowNull: false
        });
        await queryInterface.addColumn('OperationBillItems', 'consumptionTax', {
            type: Sequelize.STRING,
            allowNull: false
        });
        await queryInterface.addColumn('OperationBillItems', 'withholdingTax', {
            type: Sequelize.STRING,
            allowNull: false
        });
        await queryInterface.addColumn('OperationBillItems', 'texedPrice', {
            type: Sequelize.STRING,
            allowNull: false
        });
    }
};

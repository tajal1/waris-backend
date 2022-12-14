'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.removeColumn('PurchaseOrders', 'price');
        await queryInterface.addColumn('PurchaseOrders', 'subTotal', { type: Sequelize.INTEGER, allowNull: false });
        await queryInterface.addColumn('PurchaseOrders', 'unitTerm', { type: Sequelize.STRING, allowNull: false });
        await queryInterface.renameColumn('PurchaseOrders', 'priceRemarks', 'costingRemarks');
        await queryInterface.addColumn('PurchaseOrders', 'taxRate', { type: Sequelize.INTEGER, allowNull: false });
        await queryInterface.addColumn('PurchaseOrders', 'tax', { type: Sequelize.INTEGER, allowNull: true });
        await queryInterface.changeColumn('PurchaseOrders', 'issueDate', {
            type: Sequelize.INTEGER.UNSIGNED,
            allowNull: false
        });
        await queryInterface.changeColumn('PurchaseOrders', 'periodStart', {
            type: Sequelize.INTEGER.UNSIGNED,
            allowNull: false
        });
        await queryInterface.changeColumn('PurchaseOrders', 'periodEnd', {
            type: Sequelize.INTEGER.UNSIGNED,
            allowNull: false
        });
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.addColumn('PurchaseOrders', 'price', { type: Sequelize.INTEGER, allowNull: false });
        await queryInterface.removeColumn('PurchaseOrders', 'subTotal');
        await queryInterface.removeColumn('PurchaseOrders', 'unitTerm');
        await queryInterface.renameColumn('PurchaseOrders', 'costingRemarks', 'priceRemarks');
        await queryInterface.removeColumn('PurchaseOrders', 'taxRate');
        await queryInterface.removeColumn('PurchaseOrders', 'tax');
        await queryInterface.changeColumn('PurchaseOrders', 'issueDate', {
            type: Sequelize.DATE,
            allowNull: false
        });
        await queryInterface.changeColumn('PurchaseOrders', 'periodStart', {
            type: Sequelize.DATE,
            allowNull: false
        });
        await queryInterface.changeColumn('PurchaseOrders', 'periodEnd', {
            type: Sequelize.DATE,
            allowNull: false
        });
    }
};

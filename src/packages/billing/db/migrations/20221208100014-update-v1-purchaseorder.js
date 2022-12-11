'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.removeColumn('PurchaseOrders', 'jobProgressId');
        await queryInterface.addColumn('PurchaseOrders', 'agentAccountAgencyId', {
            type: Sequelize.INTEGER,
            allowNull: false
        });
        await queryInterface.addColumn('PurchaseOrders', 'partnerAccountAgencyId', {
            type: Sequelize.INTEGER,
            allowNull: false
        });
        await queryInterface.addColumn('PurchaseOrders', 'partnerName', { type: Sequelize.STRING, allowNull: true });
        await queryInterface.addColumn('PurchaseOrders', 'title', { type: Sequelize.STRING, allowNull: false });
        await queryInterface.addColumn('PurchaseOrders', 'subTitle', { type: Sequelize.STRING, allowNull: true });
        await queryInterface.addColumn('PurchaseOrders', 'priceRemarks', { type: Sequelize.STRING, allowNull: false });
        await queryInterface.addColumn('PurchaseOrders', 'periodStart', { type: Sequelize.DATE, allowNull: false });
        await queryInterface.addColumn('PurchaseOrders', 'periodEnd', { type: Sequelize.DATE, allowNull: false });
        await queryInterface.addColumn('PurchaseOrders', 'remarks', { type: Sequelize.STRING, allowNull: true });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.addColumn('PurchaseOrders', 'jobProgressId', {
            type: Sequelize.INTEGER,
            allowNull: false
        });
        await queryInterface.removeColumn('PurchaseOrders', 'agentAccountAgencyId');
        await queryInterface.removeColumn('PurchaseOrders', 'partnerAccountAgencyId');
        await queryInterface.removeColumn('PurchaseOrders', 'partnerName');
        await queryInterface.removeColumn('PurchaseOrders', 'title');
        await queryInterface.removeColumn('PurchaseOrders', 'subTitle');
        await queryInterface.removeColumn('PurchaseOrders', 'priceRemarks');
        await queryInterface.removeColumn('PurchaseOrders', 'periodStart');
        await queryInterface.removeColumn('PurchaseOrders', 'periodEnd');
        await queryInterface.removeColumn('PurchaseOrders', 'remarks');
    }
};

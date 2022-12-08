'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn('PurchaseOrders', 'agentAccountAgencyId', {type: Sequelize.INTEGER, allowNull: false});
    await queryInterface.addColumn('PurchaseOrders', 'partnerAccountAgencyId', {type: Sequelize.INTEGER, allowNull: false});
    await queryInterface.addColumn('PurchaseOrders', 'partnerName', {type: Sequelize.INTEGER, allowNull: true});
    await queryInterface.addColumn('PurchaseOrders', 'title', {type: Sequelize.INTEGER, allowNull: false});
    await queryInterface.addColumn('PurchaseOrders', 'subTitle', {type: Sequelize.INTEGER, allowNull: true});
    await queryInterface.addColumn('PurchaseOrders', 'priceRemarks', {type: Sequelize.INTEGER, allowNull: false});
    await queryInterface.addColumn('PurchaseOrders', 'periodStart', {type: Sequelize.INTEGER, allowNull: false});
    await queryInterface.addColumn('PurchaseOrders', 'periodEnd', {type: Sequelize.INTEGER, allowNull: false});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn('PurchaseOrders', 'agentAccountAgencyId');
    await queryInterface.removeColumn('PurchaseOrders', 'partnerAccountAgencyId');
    await queryInterface.removeColumn('PurchaseOrders', 'partnerName');
    await queryInterface.removeColumn('PurchaseOrders', 'title');
    await queryInterface.removeColumn('PurchaseOrders', 'subTitle');
    await queryInterface.removeColumn('PurchaseOrders', 'priceRemarks');
    await queryInterface.removeColumn('PurchaseOrders', 'periodStart');
    await queryInterface.removeColumn('PurchaseOrders', 'periodEnd');

  }
};

'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn('OperationBillItems', 'type', {type: Sequelize.Enum('job','expense'), allowNull: false});
    await queryInterface.addColumn('OperationBillItems', 'isTaxedUnitPrice', {type: Sequelize.INTEGER, allowNull: false});
    await queryInterface.addColumn('OperationBillItems', 'taxRate', {type: Sequelize.INTEGER, allowNull: false});
    await queryInterface.addColumn('OperationBillItems', 'tax', {type: Sequelize.INTEGER, allowNull: false});

  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn('OperationBillItems', 'type');
    await queryInterface.removeColumn('OperationBillItems', 'isTaxedUnitPrice');
    await queryInterface.removeColumn('OperationBillItems', 'taxRate');
    await queryInterface.removeColumn('OperationBillItems', 'tax');

  }
};

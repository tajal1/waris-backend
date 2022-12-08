'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn('Contracts', 'rewardUnitRemarks', {
      type: Sequelize.STRING,
      allowNull: true
    });
    await queryInterface.addColumn('Contracts', 'isPhysicalWork', {
      type: Sequelize.INTEGER,
      allowNull: false
    });
    await queryInterface.addColumn('Contracts', 'isBelowSixMonthsWork', {
      type: Sequelize.INTEGER,
      allowNull: false
    });
    await queryInterface.addColumn('Contracts', 'cannotRetireUntilDate', {
      type: Sequelize.DATE,
      allowNull: true
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn('Contracts', 'rewardUnitRemarks');
    await queryInterface.removeColumn('Contracts', 'isPhysicalWork');
    await queryInterface.removeColumn('Contracts', 'isBelowSixMonthsWork');
    await queryInterface.removeColumn('Contracts', 'cannotRetireUntilDate');

  }
};

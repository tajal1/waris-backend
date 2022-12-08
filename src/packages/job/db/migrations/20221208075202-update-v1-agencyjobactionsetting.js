'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn('AgencyJobActionSettings', 'name', {
      name: Sequelize.STRING,
      allowNull: false
    });
    await queryInterface.addColumn('AgencyJobActionSettings', 'type', {
      name: Sequelize.Enum('execution', 'time','custom'),
      allowNull: false
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn('AgencyJobActionSettings', 'name');
    await queryInterface.removeColumn('AgencyJobActionSettings', 'type');

  }
};

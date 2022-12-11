'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn('QuotationItems', 'taxRate', { type: Sequelize.INTEGER, allowNull: false });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn('QuotationItems', 'taxRate');
    }
};

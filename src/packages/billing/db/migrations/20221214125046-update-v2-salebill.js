'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.changeColumn('SaleBills', 'issueDate', {
            type: Sequelize.INTEGER.UNSIGNED,
            allowNull: false
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.changeColumn('SaleBills', 'issueDate', {
            type: Sequelize.DATE,
            allowNull: false
        });
    }
};

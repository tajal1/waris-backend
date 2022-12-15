'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.changeColumn('SaleBills', 'issueDate', {
            type: Sequelize.INTEGER.UNSIGNED,
            allowNull: false
        });
        await queryInterface.removeColumn('SaleBills', 'isProcessed');
        await queryInterface.removeColumn('SaleBills', 'isReviewed');
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.changeColumn('SaleBills', 'issueDate', {
            type: Sequelize.DATE,
            allowNull: false
        });
        await queryInterface.addColumn('SaleBills', 'isProcessed', {
            type: Sequelize.BOOLEAN,
            allowNull: false,
            defaultValue: false
        });
        await queryInterface.addColumn('SaleBills', 'isReviewed', {
            type: Sequelize.BOOLEAN,
            allowNull: false,
            defaultValue: false
        });
    }
};

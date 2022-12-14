'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.addColumn('OperationBills', 'contractId', {
            type: Sequelize.INTEGER,
            allowNull: false
        });
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.removeColumn('OperationBills', 'contractId');
    }
};

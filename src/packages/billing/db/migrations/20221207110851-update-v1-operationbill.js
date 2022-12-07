'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.removeConstraint('OperationBills', 'operationbills_ibfk_1');
        await queryInterface.removeColumn('OperationBills', 'contractId');
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.addColumn('OperationBills', 'contractId', {
            type: Sequelize.INTEGER,
            allowNull: false
        });
        await queryInterface.addConstraint('OperationBills', {
            fields: ['contractId'],
            type: 'foreign key',
            name: 'operationbills_ibfk_1',
            references: {
                table: 'Contracts',
                field: 'id'
            }
        });
    }
};

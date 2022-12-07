'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.removeConstraint('Quotations', 'quotations_ibfk_1');
        await queryInterface.removeColumn('Quotations', 'contractId');
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.addColumn('Quotations', 'contractId', {
            type: Sequelize.INTEGER,
            allowNull: false
        });
        await queryInterface.addConstraint('Quotations', {
            fields: ['contractId'],
            type: 'foreign key',
            name: 'quotations_ibfk_1',
            references: {
                table: 'Contracts',
                field: 'id'
            }
        });
    }
};

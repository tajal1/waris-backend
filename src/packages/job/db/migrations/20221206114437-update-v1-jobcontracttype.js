'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.dropTable('JobContractTypes');
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.createTable('JobContractTypes', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            jobId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'Jobs',
                    key: 'id'
                }
            },
            contractType: { type: Sequelize.STRING, allowNull: false },
            createdAt: {
                allowNull: false,
                type: Sequelize.DATE,
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
            },
            updatedAt: {
                allowNull: false,
                type: Sequelize.DATE,
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
            }
        });
    }
};

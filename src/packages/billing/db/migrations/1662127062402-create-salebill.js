'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('SaleBills', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            jobProgressId: { type: Sequelize.INTEGER, allowNull: false },
            quotationId: {
                type: Sequelize.INTEGER,
                allowNull: true,
                references: {
                    model: 'Quotations',
                    key: 'id'
                }
            },
            saleBillUID: { type: Sequelize.STRING, allowNull: false },
            issueDate: { type: Sequelize.DATE, allowNull: false },
            isMonthConfirmed: { type: Sequelize.BOOLEAN, allowNull: false },
            isProcessed: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
            isReviewed: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
            remarks: { type: Sequelize.STRING, allowNull: true },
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
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.dropTable('SaleBills');
    }
};

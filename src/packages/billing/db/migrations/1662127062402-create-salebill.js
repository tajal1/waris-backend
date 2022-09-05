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
            jobProgressId: { type: Sequelize.INTEGER, isRequired: true },
            quotationId: {
                type: Sequelize.INTEGER,
                isRequired: false,
                references: {
                    model: 'Quotations',
                    key: 'id'
                }
            },
            saleBillUID: { type: Sequelize.STRING, isRequired: true },
            issueDate: { type: Sequelize.DATE, isRequired: true },
            isMonthConfirmed: { type: Sequelize.BOOLEAN, isRequired: true },
            isProcessed: { type: Sequelize.BOOLEAN, isRequired: true, defaultValue: false },
            isReviewed: { type: Sequelize.BOOLEAN, isRequired: true, defaultValue: false },
            remarks: { type: Sequelize.STRING, isRequired: false },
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

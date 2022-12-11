'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.dropTable('Contracts');
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.createTable('Contracts', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            jobProgressId: { type: Sequelize.INTEGER, allowNull: false },
            contractType: { type: Sequelize.STRING, allowNull: false },
            contractDate: { type: Sequelize.DATE, allowNull: false },
            opsPeriodStart: { type: Sequelize.DATE, allowNull: false },
            opsPeriodEnd: { type: Sequelize.DATE, allowNull: false },
            isFortyDayPriorAlert: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
            alertDate: { type: Sequelize.DATE, allowNull: false },
            rewardUnit: { type: Sequelize.STRING, allowNull: false },
            rewardPrice: { type: Sequelize.STRING, allowNull: false },
            manHours: { type: Sequelize.INTEGER, allowNull: false },
            opsDetails: { type: Sequelize.STRING, allowNull: true },
            isExpensePayment: { type: Sequelize.BOOLEAN, allowNull: false },
            businessMemo: { type: Sequelize.STRING, allowNull: true },
            shouldCheckOpsReport: { type: Sequelize.BOOLEAN, allowNull: false },
            isNoWithholdingTax: { type: Sequelize.BOOLEAN, allowNull: false },
            billingMemo: { type: Sequelize.STRING, allowNull: true },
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

'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('Contracts', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            jobProgressId: { type: Sequelize.INTEGER, isRequired: true },
            contractType: { type: Sequelize.STRING, isRequired: true },
            contractDate: { type: Sequelize.DATE, isRequired: true },
            opsPeriodStart: { type: Sequelize.DATE, isRequired: true },
            opsPeriodEnd: { type: Sequelize.DATE, isRequired: true },
            isFortyDayPriorAlert: { type: Sequelize.BOOLEAN, isRequired: true, defaultValue: false },
            alertDate: { type: Sequelize.DATE, isRequired: true },
            rewardUnit: { type: Sequelize.STRING, isRequired: true },
            rewardPrice: { type: Sequelize.STRING, isRequired: true },
            manHours: { type: Sequelize.INTEGER, isRequired: true },
            opsDetails: { type: Sequelize.STRING, isRequired: false },
            isExpensePayment: { type: Sequelize.BOOLEAN, isRequired: true },
            businessMemo: { type: Sequelize.STRING, isRequired: false },
            shouldCheckOpsReport: { type: Sequelize.BOOLEAN, isRequired: true },
            isNoWithholdingTax: { type: Sequelize.BOOLEAN, isRequired: true },
            billingMemo: { type: Sequelize.STRING, isRequired: false },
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
        await queryInterface.dropTable('Contracts');
    }
};

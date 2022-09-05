'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('SaleMonths', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            saleBillId: {
                type: Sequelize.INTEGER,
                isRequired: true,
                references: {
                    model: 'SaleBills',
                    key: 'id'
                }
            },
            expectedBillingDate: { type: Sequelize.DATE, isRequired: true },
            billAmount: { type: Sequelize.STRING, isRequired: true },
            memo: { type: Sequelize.STRING, isRequired: false },
            isSaleRequestConfirmed: { type: Sequelize.BOOLEAN, isRequired: true, defaultValue: false },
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
        await queryInterface.dropTable('SaleMonths');
    }
};

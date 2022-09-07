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
                allowNull: false,
                references: {
                    model: 'SaleBills',
                    key: 'id'
                }
            },
            expectedBillingDate: { type: Sequelize.DATE, allowNull: false },
            billAmount: { type: Sequelize.STRING, allowNull: false },
            memo: { type: Sequelize.STRING, allowNull: true },
            isSaleRequestConfirmed: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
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

'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('OperationBillItems', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            operationBillId: {
                type: Sequelize.INTEGER,
                isRequired: true,
                references: {
                    model: 'OperationBills',
                    key: 'id'
                }
            },
            name: { type: Sequelize.STRING, isRequired: true },
            unitPrice: { type: Sequelize.STRING, isRequired: true },
            quantity: { type: Sequelize.INTEGER, isRequired: true },
            unit: { type: Sequelize.STRING, isRequired: true },
            price: { type: Sequelize.STRING, isRequired: true },
            consumptionTax: { type: Sequelize.STRING, isRequired: true },
            withholdingTax: { type: Sequelize.STRING, isRequired: true },
            texedPrice: { type: Sequelize.STRING, isRequired: true },
            remarks: { type: Sequelize.STRING, isRequired: true },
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
        await queryInterface.dropTable('OperationBillItems');
    }
};

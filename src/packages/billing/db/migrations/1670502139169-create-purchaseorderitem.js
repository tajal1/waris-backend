'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('PurchaseOrderItems', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            purchaseOrderId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'PurchaseOrders',
                    key: 'id'
                }
            },
            name: { type: Sequelize.STRING, allowNull: false },
            unitPrice: { type: Sequelize.INTEGER, allowNull: false },
            quantity: { type: Sequelize.INTEGER, allowNull: false },
            unit: { type: Sequelize.STRING, allowNull: false },
            price: { type: Sequelize.INTEGER, allowNull: false },
            isTaxed: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
            taxRate: { type: Sequelize.INTEGER, allowNull: false },
            tax: { type: Sequelize.INTEGER, allowNull: false },
            remarks: { type: Sequelize.STRING, allowNull: false },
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
        await queryInterface.dropTable('PurchaseOrderItems');
    }
};

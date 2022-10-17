'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('PurchaseOrders', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            jobProgressId: { type: Sequelize.INTEGER, allowNull: false },
            quotationId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'Quotations',
                    key: 'id'
                }
            },
            purchaseOrderUID: { type: Sequelize.STRING, allowNull: false },
            price: { type: Sequelize.STRING, allowNull: false },
            issueDate: { type: Sequelize.DATE, allowNull: false },
            reviewStatus: { type: Sequelize.STRING, allowNull: false, defaultValue: 'unconfirmed' },
            isIssued: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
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
        await queryInterface.dropTable('PurchaseOrders');
    }
};

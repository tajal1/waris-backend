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
            jobProgressId: { type: Sequelize.INTEGER, isRequired: true },
            quotationId: {
                type: Sequelize.INTEGER,
                isRequired: true,
                references: {
                    model: 'Quotations',
                    key: 'id'
                }
            },
            purchaseOrderUID: { type: Sequelize.STRING, isRequired: true },
            price: { type: Sequelize.STRING, isRequired: true },
            issueDate: { type: Sequelize.DATE, isRequired: true },
            reviewStatus: { type: Sequelize.STRING, isRequired: true, defaultValue: 'unconfirmed' },
            isIssued: { type: Sequelize.BOOLEAN, isRequired: true, defaultValue: false },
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

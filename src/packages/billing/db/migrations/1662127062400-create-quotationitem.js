'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('QuotationItems', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            quotationId: { type: Sequelize.INTEGER, allowNull: false },
            name: { type: Sequelize.STRING, allowNull: false },
            unitPrice: { type: Sequelize.STRING, allowNull: false },
            quantity: { type: Sequelize.INTEGER, allowNull: false },
            unit: { type: Sequelize.STRING, allowNull: false },
            price: { type: Sequelize.STRING, allowNull: false },
            isTaxed: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
            tax: { type: Sequelize.STRING, allowNull: false },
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
        await queryInterface.dropTable('QuotationItems');
    }
};

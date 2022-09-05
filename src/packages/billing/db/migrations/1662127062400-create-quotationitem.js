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
            quotationId: { type: Sequelize.INTEGER, isRequired: true },
            name: { type: Sequelize.STRING, isRequired: true },
            unitPrice: { type: Sequelize.STRING, isRequired: true },
            quantity: { type: Sequelize.INTEGER, isRequired: true },
            unit: { type: Sequelize.STRING, isRequired: true },
            price: { type: Sequelize.STRING, isRequired: true },
            isTaxed: { type: Sequelize.BOOLEAN, isRequired: true, defaultValue: false },
            tax: { type: Sequelize.STRING, isRequired: true },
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
        await queryInterface.dropTable('QuotationItems');
    }
};

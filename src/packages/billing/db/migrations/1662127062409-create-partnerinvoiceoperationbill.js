'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('PartnerInvoiceOperationBills', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            partnerInvoiceId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'PartnerInvoices',
                    key: 'id'
                }
            },
            operationBillId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'OperationBills',
                    key: 'id'
                }
            },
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
        await queryInterface.dropTable('PartnerInvoiceOperationBills');
    }
};

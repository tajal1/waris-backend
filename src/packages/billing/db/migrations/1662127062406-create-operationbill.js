'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('OperationBills', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            contractId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'Contracts',
                    key: 'id'
                }
            },
            partnerAccountAgencyId: { type: Sequelize.INTEGER, allowNull: false },
            agencyId: { type: Sequelize.INTEGER, allowNull: false },
            jobId: { type: Sequelize.INTEGER, allowNull: false },
            isDraft: { type: Sequelize.BOOLEAN, allowNull: false },
            opsReportFileURL: { type: Sequelize.STRING, allowNull: true },
            filingDate: { type: Sequelize.DATE, allowNull: false },
            opsPeriodStart: { type: Sequelize.DATE, allowNull: false },
            opsPeriodEnd: { type: Sequelize.DATE, allowNull: false },
            reviewStatus: { type: Sequelize.STRING, allowNull: false, defaultValue: 'unconfirmed' },
            remarks: { type: Sequelize.STRING, allowNull: false },
            isNoConsumptionTax: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
            isNoWithholdingTax: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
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
        await queryInterface.dropTable('OperationBills');
    }
};

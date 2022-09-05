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
                isRequired: true,
                references: {
                    model: 'Contracts',
                    key: 'id'
                }
            },
            partnerAccountAgencyId: { type: Sequelize.INTEGER, isRequired: true },
            agencyId: { type: Sequelize.INTEGER, isRequired: true },
            jobId: { type: Sequelize.INTEGER, isRequired: true },
            isDraft: { type: Sequelize.BOOLEAN, isRequired: true },
            opsReportFileURL: { type: Sequelize.STRING, isRequired: false },
            filingDate: { type: Sequelize.DATE, isRequired: true },
            opsPeriodStart: { type: Sequelize.DATE, isRequired: true },
            opsPeriodEnd: { type: Sequelize.DATE, isRequired: true },
            reviewStatus: { type: Sequelize.STRING, isRequired: true, defaultValue: 'unconfirmed' },
            remarks: { type: Sequelize.STRING, isRequired: true },
            isNoConsumptionTax: { type: Sequelize.BOOLEAN, isRequired: true, defaultValue: false },
            isNoWithholdingTax: { type: Sequelize.BOOLEAN, isRequired: true, defaultValue: false },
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

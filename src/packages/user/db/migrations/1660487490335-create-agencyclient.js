'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('AgencyClients', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            agencyId: { type: Sequelize.STRING, isRequired: true },
            name: { type: Sequelize.STRING, isRequired: true },
            nameFurigana: { type: Sequelize.STRING, isRequired: true },
            lastUpdateAgent: { type: Sequelize.DATE, isRequired: true },
            lastUpdateTimestamp: { type: Sequelize.DATE, isRequired: true },
            clientUId: { type: Sequelize.STRING, isRequired: true },
            salesforceId: { type: Sequelize.STRING, isRequired: true },
            companyName: { type: Sequelize.STRING, isRequired: true },
            companyOverview: { type: Sequelize.STRING, isRequired: true },
            companySlogan: { type: Sequelize.STRING, isRequired: true },
            zipCode: { type: Sequelize.STRING, isRequired: true },
            address: { type: Sequelize.STRING, isRequired: true },
            estYear: { type: Sequelize.DATE, isRequired: true },
            numberOfEmployees: { type: Sequelize.STRING, isRequired: true },
            capital: { type: Sequelize.STRING, isRequired: true },
            privacy: { type: Sequelize.STRING, isRequired: true },
            lastYearSales: { type: Sequelize.STRING, isRequired: true },
            industryMajor: { type: Sequelize.STRING, isRequired: true },
            industryMinor: { type: Sequelize.STRING, isRequired: true },
            corporatePhase: { type: Sequelize.STRING, isRequired: true },
            phone: { type: Sequelize.STRING, isRequired: true },
            monthlyInvoiceDeadline: { type: Sequelize.STRING, isRequired: true },
            paymentMethod: { type: Sequelize.STRING, isRequired: true },
            monthlyPaymentDate: { type: Sequelize.DATE, isRequired: true },
            paymentRemark: { type: Sequelize.STRING, isRequired: true },
            isDisabled: { type: Sequelize.BOOLEAN, isRequired: true },
            authorAgent: { type: Sequelize.STRING, isRequired: true },
            lastUpdateAgentId: { type: Sequelize.STRING, isRequired: true },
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
        await queryInterface.dropTable('AgencyClients');
    }
};

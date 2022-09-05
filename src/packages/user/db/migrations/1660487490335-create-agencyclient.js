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
            agencyId: {
                type: Sequelize.INTEGER,
                isRequired: true,
                references: {
                    model: 'Agencies',
                    key: 'id'
                }
            },
            name: { type: Sequelize.STRING, isRequired: true },
            nameFurigana: { type: Sequelize.STRING, isRequired: true },
            clientUId: { type: Sequelize.STRING, isRequired: true },
            salesforceId: { type: Sequelize.STRING, isRequired: true },
            companyName: { type: Sequelize.STRING, isRequired: true },
            companyOverview: { type: Sequelize.STRING, isRequired: true },
            companySlogan: { type: Sequelize.STRING, isRequired: true },
            zipCode: { type: Sequelize.STRING, isRequired: true },
            address: { type: Sequelize.STRING, isRequired: true },
            estYear: { type: Sequelize.DATE, isRequired: true },
            numberOfEmployees: { type: Sequelize.INTEGER, isRequired: true },
            capital: { type: Sequelize.STRING, isRequired: true },
            privacy: { type: Sequelize.STRING, isRequired: true, defaultValue: 'private' },
            lastYearSales: { type: Sequelize.INTEGER, isRequired: true },
            industryMajor: { type: Sequelize.STRING, isRequired: true },
            industryMinor: { type: Sequelize.STRING, isRequired: true },
            corporatePhase: { type: Sequelize.STRING, isRequired: true },
            phone: { type: Sequelize.STRING, isRequired: true },
            monthlyInvoiceDeadline: { type: Sequelize.INTEGER, isRequired: true },
            paymentMethod: { type: Sequelize.STRING, isRequired: true },
            monthlyPaymentDate: { type: Sequelize.INTEGER, isRequired: true },
            paymentRemark: { type: Sequelize.STRING, isRequired: true },
            isDisabled: { type: Sequelize.BOOLEAN, isRequired: true, defaultValue: false },
            createdAt: { type: Sequelize.DATE, isRequired: true },
            authorAgentAccountAgencyId: { type: Sequelize.INTEGER, isRequired: true },
            updatedAt: { type: Sequelize.DATE, isRequired: true },
            lastUpdateAgentAccountAgencyId: { type: Sequelize.INTEGER, isRequired: true },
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

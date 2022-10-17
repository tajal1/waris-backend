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
                allowNull: false,
                references: {
                    model: 'Agencies',
                    key: 'id'
                }
            },
            name: { type: Sequelize.STRING, allowNull: false },
            nameFurigana: { type: Sequelize.STRING, allowNull: false },
            clientUId: { type: Sequelize.STRING, allowNull: false },
            salesforceId: { type: Sequelize.STRING, allowNull: false },
            companyName: { type: Sequelize.STRING, allowNull: false },
            companyOverview: { type: Sequelize.STRING, allowNull: false },
            companySlogan: { type: Sequelize.STRING, allowNull: false },
            zipCode: { type: Sequelize.STRING, allowNull: false },
            address: { type: Sequelize.STRING, allowNull: false },
            estYear: { type: Sequelize.DATE, allowNull: false },
            numberOfEmployees: { type: Sequelize.INTEGER, allowNull: false },
            capital: { type: Sequelize.STRING, allowNull: false },
            privacy: { type: Sequelize.STRING, allowNull: false, defaultValue: 'private' },
            lastYearSales: { type: Sequelize.INTEGER, allowNull: false },
            industryMajor: { type: Sequelize.STRING, allowNull: false },
            industryMinor: { type: Sequelize.STRING, allowNull: false },
            corporatePhase: { type: Sequelize.STRING, allowNull: false },
            phone: { type: Sequelize.STRING, allowNull: false },
            monthlyInvoiceDeadline: { type: Sequelize.INTEGER, allowNull: false },
            paymentMethod: { type: Sequelize.STRING, allowNull: false },
            monthlyPaymentDate: { type: Sequelize.INTEGER, allowNull: false },
            paymentRemark: { type: Sequelize.STRING, allowNull: false },
            isDisabled: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
            createdAt: { type: Sequelize.DATE, allowNull: false },
            authorAgentAccountAgencyId: { type: Sequelize.INTEGER, allowNull: false },
            updatedAt: { type: Sequelize.DATE, allowNull: false },
            lastUpdateAgentAccountAgencyId: { type: Sequelize.INTEGER, allowNull: false },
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

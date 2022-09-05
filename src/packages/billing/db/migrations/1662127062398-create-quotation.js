'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('Quotations', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            contractId: {
                type: Sequelize.INTEGER,
                isRequired: false,
                references: {
                    model: 'Contracts',
                    key: 'id'
                }
            },
            partnerAccountAgencyId: { type: Sequelize.INTEGER, isRequired: true },
            agencyId: { type: Sequelize.INTEGER, isRequired: true },
            jobId: { type: Sequelize.INTEGER, isRequired: true },
            agencyClientId: { type: Sequelize.INTEGER, isRequired: true },
            issuanceDate: { type: Sequelize.DATE, isRequired: false },
            isIssued: { type: Sequelize.BOOLEAN, isRequired: true, defaultValue: false },
            postCode: { type: Sequelize.STRING, isRequired: true },
            address: { type: Sequelize.STRING, isRequired: true },
            quotationUID: { type: Sequelize.STRING, isRequired: true },
            subject: { type: Sequelize.STRING, isRequired: true },
            validUntil: { type: Sequelize.DATE, isRequired: true },
            estCost: { type: Sequelize.STRING, isRequired: true },
            remarks: { type: Sequelize.STRING, isRequired: true },
            contractPeriodStart: { type: Sequelize.DATE, isRequired: true },
            contractPeriodEnd: { type: Sequelize.DATE, isRequired: true },
            reviewStatus: { type: Sequelize.STRING, isRequired: true, defaultValue: 'unconfirmed' },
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
        await queryInterface.dropTable('Quotations');
    }
};

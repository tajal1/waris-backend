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
                allowNull: true,
                references: {
                    model: 'Contracts',
                    key: 'id'
                }
            },
            partnerAccountAgencyId: { type: Sequelize.INTEGER, allowNull: false },
            agencyId: { type: Sequelize.INTEGER, allowNull: false },
            jobId: { type: Sequelize.INTEGER, allowNull: false },
            agencyClientId: { type: Sequelize.INTEGER, allowNull: false },
            issuanceDate: { type: Sequelize.DATE, allowNull: true },
            isIssued: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
            postCode: { type: Sequelize.STRING, allowNull: false },
            address: { type: Sequelize.STRING, allowNull: false },
            quotationUID: { type: Sequelize.STRING, allowNull: false },
            subject: { type: Sequelize.STRING, allowNull: false },
            validUntil: { type: Sequelize.DATE, allowNull: false },
            estCost: { type: Sequelize.STRING, allowNull: false },
            remarks: { type: Sequelize.STRING, allowNull: false },
            contractPeriodStart: { type: Sequelize.DATE, allowNull: false },
            contractPeriodEnd: { type: Sequelize.DATE, allowNull: false },
            reviewStatus: { type: Sequelize.STRING, allowNull: false, defaultValue: 'unconfirmed' },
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

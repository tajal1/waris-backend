'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('PartnerAccountAgencyDetailedProfiles', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            partnerAccountId: {
                type: Sequelize.INTEGER,
                isRequired: true,
                references: {
                    model: 'PartnerAccounts',
                    key: 'id'
                }
            },
            agencyId: {
                type: Sequelize.INTEGER,
                isRequired: true,
                references: {
                    model: 'Agencies',
                    key: 'id'
                }
            },
            noSQLId: { type: Sequelize.STRING, isRequired: false },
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
        await queryInterface.dropTable('PartnerAccountAgencyDetailedProfiles');
    }
};

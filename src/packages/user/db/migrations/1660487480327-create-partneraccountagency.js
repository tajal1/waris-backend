'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('PartnerAccountAgencies', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            partnerAccountId: { type: Sequelize.INTEGER, isRequired: true },
            agencyId: { type: Sequelize.INTEGER, isRequired: true },
            lastUpdateAgentId: { type: Sequelize.INTEGER, isRequired: false },
            lastUpdateTimestamp: { type: Sequelize.STRING, isRequired: false },
            partnerUID: { type: Sequelize.STRING, isRequired: true },
            dateOfRegistration: { type: Sequelize.DATE, isRequired: true },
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
        await queryInterface.dropTable('PartnerAccountAgencies');
    }
};

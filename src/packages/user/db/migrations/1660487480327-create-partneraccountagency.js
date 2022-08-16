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
            partnerAccountId: { type: Sequelize.STRING, isRequired: true },
            agencyId: { type: Sequelize.STRING, isRequired: true },
            lastUpdateAgentId: { type: Sequelize.STRING, isRequired: false },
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

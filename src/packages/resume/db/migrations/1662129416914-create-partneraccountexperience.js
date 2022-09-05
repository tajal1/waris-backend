'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('PartnerAccountExperiences', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            partnerAccountId: { type: Sequelize.INTEGER, isRequired: true },
            company: { type: Sequelize.STRING, isRequired: true },
            startDate: { type: Sequelize.DATE, isRequired: true },
            endDate: { type: Sequelize.DATE, isRequired: false },
            isStillWorking: { type: Sequelize.BOOLEAN, isRequired: false },
            jobTitle: { type: Sequelize.STRING, isRequired: true },
            contractType: { type: Sequelize.STRING, isRequired: true },
            agency: { type: Sequelize.STRING, isRequired: false },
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
        await queryInterface.dropTable('PartnerAccountExperiences');
    }
};

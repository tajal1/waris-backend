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
            partnerAccountId: { type: Sequelize.INTEGER, allowNull: false },
            company: { type: Sequelize.STRING, allowNull: false },
            startDate: { type: Sequelize.DATE, allowNull: false },
            endDate: { type: Sequelize.DATE, allowNull: true },
            isStillWorking: { type: Sequelize.BOOLEAN, allowNull: true },
            jobTitle: { type: Sequelize.STRING, allowNull: false },
            contractType: { type: Sequelize.STRING, allowNull: false },
            agency: { type: Sequelize.STRING, allowNull: true },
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

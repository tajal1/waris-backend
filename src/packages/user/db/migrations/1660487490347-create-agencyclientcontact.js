'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('AgencyClientContacts', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            agencyClientId: { type: Sequelize.INTEGER, isRequired: true },
            contactUId: { type: Sequelize.STRING, isRequired: true },
            firstName: { type: Sequelize.STRING, isRequired: true },
            lastName: { type: Sequelize.BOOLEAN, isRequired: true },
            department: { type: Sequelize.STRING, isRequired: true },
            extCollabId: { type: Sequelize.STRING, isRequired: true },
            email: { type: Sequelize.STRING, isRequired: true },
            phone: { type: Sequelize.STRING, isRequired: true },
            salesAgent: { type: Sequelize.STRING, isRequired: true },
            isRetired: { type: Sequelize.BOOLEAN, isRequired: true },
            authorAgentId: { type: Sequelize.INTEGER, isRequired: true },
            lastUpdateAgentId: { type: Sequelize.INTEGER, isRequired: true },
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
        await queryInterface.dropTable('AgencyClientContacts');
    }
};

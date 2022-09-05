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
            agencyClientId: {
                type: Sequelize.INTEGER,
                isRequired: true,
                references: {
                    model: 'AgencyClients',
                    key: 'id'
                }
            },
            contactUId: { type: Sequelize.STRING, isRequired: true },
            firstName: { type: Sequelize.STRING, isRequired: true },
            lastName: { type: Sequelize.STRING, isRequired: true },
            department: { type: Sequelize.STRING, isRequired: true },
            extCollabId: { type: Sequelize.INTEGER, isRequired: true },
            email: { type: Sequelize.STRING, isRequired: true },
            phone: { type: Sequelize.STRING, isRequired: true },
            salesAgent: { type: Sequelize.STRING, isRequired: true },
            isRetired: { type: Sequelize.BOOLEAN, isRequired: true, defaultValue: false },
            createdAt: { type: Sequelize.DATE, isRequired: true },
            authorAgentAccountAgencyId: { type: Sequelize.INTEGER, isRequired: true },
            updatedAt: { type: Sequelize.DATE, isRequired: true },
            authorAgentAccountAgencyId: { type: Sequelize.INTEGER, isRequired: true },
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

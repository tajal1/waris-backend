'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('AgencyClientMemos', {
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
            agentAccountAgencyId: {
                type: Sequelize.INTEGER,
                isRequired: true,
                references: {
                    model: 'AgentAccountAgencies',
                    key: 'id'
                }
            },
            timestamp: { type: Sequelize.INTEGER, isRequired: true },
            note: { type: Sequelize.STRING, isRequired: true },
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
        await queryInterface.dropTable('AgencyClientMemos');
    }
};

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
                allowNull: false,
                references: {
                    model: 'AgencyClients',
                    key: 'id'
                }
            },
            agentAccountAgencyId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'AgentAccountAgencies',
                    key: 'id'
                }
            },
            timestamp: { type: Sequelize.INTEGER, allowNull: false },
            note: { type: Sequelize.STRING, allowNull: false },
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

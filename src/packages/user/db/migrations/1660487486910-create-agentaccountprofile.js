'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('AgentAccountProfiles', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            agentAccountId: {
                type: Sequelize.INTEGER,
                isRequired: true,
                references: {
                    model: 'AgentAccounts',
                    key: 'id'
                }
            },
            name: { type: Sequelize.STRING, isRequired: true },
            profileImageURL: { type: Sequelize.STRING, isRequired: true },
            salesforceId: { type: Sequelize.STRING, isRequired: true },
            agentUID: { type: Sequelize.STRING, isRequired: true },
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
        await queryInterface.dropTable('AgentAccountProfiles');
    }
};

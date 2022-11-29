'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('MeetingSchedules', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            agentAccountAgencyId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'AgentAccountAgencies',
                    key: 'id'
                }
            },
            partnerAccountAgencyId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'PartnerAccountAgencies',
                    key: 'id'
                }
            },
            type: { type: Sequelize.STRING, allowNull: false },
            startTime: { type: Sequelize.DATE, allowNull: false },
            timeStamp: { type: Sequelize.INTEGER, allowNull: false },
            minuteDuration: { type: Sequelize.INTEGER, allowNull: false },
            prepMinuteDuration: { type: Sequelize.INTEGER, allowNull: false },
            reviewMinuteDuration: { type: Sequelize.INTEGER, allowNull: false },
            status: { type: Sequelize.STRING, allowNull: false },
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
        await queryInterface.dropTable('MeetingSchedules');
    }
};

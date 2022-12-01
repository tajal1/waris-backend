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
                    model: 'AgentAccountAgencies',
                    key: 'id'
                }
            },
            agencyClientId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'AgencyClients',
                    key: 'id'
                }
            },
            agencyId: { type: Sequelize.INTEGER, allowNull: false },
            jobId: { type: Sequelize.INTEGER, allowNull: false },
            jobProgressID: { type: Sequelize.INTEGER, allowNull: false },
            meetingUId: { type: Sequelize.STRING, allowNull: false },
            type: { type: Sequelize.STRING, allowNull: false },
            format: { type: Sequelize.STRING, allowNull: false },
            startTime: { type: Sequelize.DATE, allowNull: false },
            timeStamp: { type: Sequelize.INTEGER, allowNull: false },
            minuteDuration: { type: Sequelize.INTEGER, allowNull: false },
            prepMinuteDuration: { type: Sequelize.INTEGER, allowNull: false },
            reviewMinuteDuration: { type: Sequelize.INTEGER, allowNull: false },
            status: { type: Sequelize.STRING, allowNull: false },
            publicAccessPassword: { type: Sequelize.STRING, allowNull: false },
            interviewInfo: { type: Sequelize.STRING, allowNull: false },
            clientContactName: { type: Sequelize.STRING, allowNull: false },
            emergencyContactDetails: { type: Sequelize.STRING, allowNull: false },
            remarks: { type: Sequelize.STRING, allowNull: false },
            clientCoordinationStatus: { type: Sequelize.STRING, allowNull: true },
            partnerCoordinationStatus: { type: Sequelize.STRING, allowNull: true },
            clientDeclineReason: { type: Sequelize.STRING, allowNull: true },
            partnerDeclineReason: { type: Sequelize.STRING, allowNull: true },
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

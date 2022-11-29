'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('MeetingScheduleArrangementChoices', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            meetingScheduleArrangementId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'MeetingScheduleArrangements',
                    key: 'id'
                }
            },
            party: { type: Sequelize.STRING, allowNull: false },
            startTime: { type: Sequelize.DATE, allowNull: false },
            timeStamp: { type: Sequelize.INTEGER, allowNull: false },
            remarks: { type: Sequelize.STRING, allowNull: true },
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
        await queryInterface.dropTable('MeetingScheduleArrangementChoices');
    }
};

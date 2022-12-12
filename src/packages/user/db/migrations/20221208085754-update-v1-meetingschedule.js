'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn('MeetingSchedules', 'scheduleRangeStart', {
            type: Sequelize.DATE,
            allowNull: true
        });
        await queryInterface.addColumn('MeetingSchedules', 'scheduleRangeEnd', {
            type: Sequelize.DATE,
            allowNull: true
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn('MeetingSchedules', 'scheduleRangeStart');
        await queryInterface.removeColumn('MeetingSchedules', 'scheduleRangeEnd');
    }
};

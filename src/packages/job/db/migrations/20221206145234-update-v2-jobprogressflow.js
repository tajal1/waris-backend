'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.addConstraint('JobProgressFlows', {
            fields: ['agencyJobActionSettingId'],
            type: 'foreign key',
            name: 'jobprogressflows_ibfk_2',
            references: {
                table: 'AgencyJobActionSettings',
                field: 'id'
            }
        });
        await queryInterface.addConstraint('JobProgressFlows', {
            fields: ['previousJobProgressFlowId'],
            type: 'foreign key',
            name: 'jobprogressflows_ibfk_3',
            references: {
                table: 'JobProgressFlows',
                field: 'id'
            }
        });
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.removeConstraint('JobProgressFlows', 'jobprogressflows_ibfk_2');
        await queryInterface.removeConstraint('JobProgressFlows', 'jobprogressflows_ibfk_3');
    }
};

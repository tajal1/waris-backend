'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.renameColumn(
            'AgencyJobProgressStageStates',
            'jobProgressStageId',
            'agencyJobProgressStageId'
        );
        await queryInterface.addConstraint('AgencyJobProgressStageStates', {
            fields: ['agencyJobProgressStageId'],
            type: 'foreign key',
            name: 'agencyjobprogressstagestates_ibfk_1',
            references: {
                table: 'AgencyJobProgressStages',
                field: 'id'
            }
        });
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.removeConstraint('AgencyJobProgressStageStates', 'agencyjobprogressstagestates_ibfk_1');
        await queryInterface.renameColumn(
            'AgencyJobProgressStageStates',
            'agencyJobProgressStageId',
            'jobProgressStageId'
        );
    }
};

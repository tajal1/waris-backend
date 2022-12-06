'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.addConstraint('AgencyJobActionSettingActionTransitions', {
            fields: ['agencyJobActionSettingId'],
            type: 'foreign key',
            name: 'agencyjobactionsettingactiontransitions_ibfk_1',
            references: {
                table: 'AgencyJobActionSettings',
                field: 'id'
            }
        });
        await queryInterface.addConstraint('AgencyJobActionSettingActionTransitions', {
            fields: ['destJobProgressStageStateId'],
            type: 'foreign key',
            name: 'agencyjobactionsettingactiontransitions_ibfk_2',
            references: {
                table: 'AgencyJobProgressStageStates',
                field: 'id'
            }
        });
        await queryInterface.removeColumn('AgencyJobActionSettingActionTransitions', 'actions');
        await queryInterface.addColumn('AgencyJobActionSettingActionTransitions', 'name', {
            type: Sequelize.STRING,
            allowNull: false
        });
        await queryInterface.addColumn('AgencyJobActionSettingActionTransitions', 'choices', {
            type: Sequelize.STRING,
            allowNull: true
        });
        await queryInterface.addColumn('AgencyJobActionSettingActionTransitions', 'comment', {
            type: Sequelize.STRING,
            allowNull: true
        });
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.removeConstraint(
            'AgencyJobActionSettingActionTransitions',
            'agencyjobactionsettingactiontransitions_ibfk_1'
        );
        await queryInterface.removeConstraint(
            'AgencyJobActionSettingActionTransitions',
            'agencyjobactionsettingactiontransitions_ibfk_2'
        );
        await queryInterface.addColumn('AgencyJobActionSettingActionTransitions', 'actions', {
            type: Sequelize.STRING,
            allowNull: false
        });
        await queryInterface.removeColumn('AgencyJobActionSettingActionTransitions', 'name');
        await queryInterface.removeColumn('AgencyJobActionSettingActionTransitions', 'choices');
        await queryInterface.removeColumn('AgencyJobActionSettingActionTransitions', 'comment');
    }
};

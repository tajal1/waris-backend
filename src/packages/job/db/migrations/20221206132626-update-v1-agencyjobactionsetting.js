'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        // await queryInterface.removeColumn('AgencyJobActionSettings', 'srcJobProgressStageStateId');
        await queryInterface.addConstraint('AgencyJobActionSettings', {
            fields: ['srcJobProgressStageStateId'],
            type: 'foreign key',
            name: 'agencyjobactionsettings_ibfk_1',
            references: {
                table: 'AgencyJobProgressStageStates',
                field: 'id'
            }
        });
        await queryInterface.removeColumn('AgencyJobActionSettings', 'jobActionSettingGroupId');
        await queryInterface.addColumn('AgencyJobActionSettings', 'agencyJobActionSettingGroupId', {
            type: Sequelize.INTEGER,
            allowNull: false
        });
        await queryInterface.addConstraint('AgencyJobActionSettings', {
            fields: ['agencyJobActionSettingGroupId'],
            type: 'foreign key',
            name: 'agencyjobactionsettings_ibfk_2',
            references: {
                table: 'AgencyJobActionSettingGroups',
                field: 'id'
            }
        });
        await queryInterface.removeColumn('AgencyJobActionSettings', 'actionType');
        await queryInterface.addColumn('AgencyJobActionSettings', 'name', { type: Sequelize.STRING, allowNull: false });
        await queryInterface.addColumn('AgencyJobActionSettings', 'type', { type: Sequelize.STRING, allowNull: false });
        await queryInterface.addColumn('AgencyJobActionSettings', 'description', {
            type: Sequelize.STRING,
            allowNull: true
        });
        await queryInterface.addColumn('AgencyJobActionSettings', 'isNotCloseable', {
            type: Sequelize.BOOLEAN,
            allowNull: false,
            defaultValue: false
        });
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.removeConstraint('AgencyJobActionSettings', 'agencyjobactionsettings_ibfk_1');
        await queryInterface.removeConstraint('AgencyJobActionSettings', 'agencyjobactionsettings_ibfk_2');
        await queryInterface.addColumn('AgencyJobActionSettings', 'jobActionSettingGroupId', {
            type: Sequelize.INTEGER,
            allowNull: false
        });
        await queryInterface.addColumn('AgencyJobActionSettings', 'actionType', {
            type: Sequelize.STRING,
            allowNull: false
        });
        await queryInterface.removeColumn('AgencyJobActionSettings', 'name');
        await queryInterface.removeColumn('AgencyJobActionSettings', 'type');
        await queryInterface.removeColumn('AgencyJobActionSettings', 'description');
        await queryInterface.removeColumn('AgencyJobActionSettings', 'isNotCloseable');
    }
};

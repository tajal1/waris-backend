'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.renameColumn(
            'JobActionSettingPermissionAgencyRoles',
            'jobActionSettingId',
            'agencyJobActionSettingId'
        );
        await queryInterface.addConstraint('JobActionSettingPermissionAgencyRoles', {
            fields: ['agencyJobActionSettingId'],
            type: 'foreign key',
            name: 'jobactionsettingpermissionagencyroles_ibfk_1',
            references: {
                table: 'AgencyJobActionSettings',
                field: 'id'
            }
        });
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.removeConstraint(
            'JobActionSettingPermissionAgencyRoles',
            'jobactionsettingpermissionagencyroles_ibfk_1'
        );
        await queryInterface.renameColumn(
            'JobActionSettingPermissionAgencyRoles',
            'agencyJobActionSettingId',
            'jobActionSettingId'
        );
    }
};

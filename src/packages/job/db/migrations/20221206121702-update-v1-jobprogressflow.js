'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.renameColumn('JobProgressFlows', 'jobActionSettingId', 'agencyJobActionSettingId');
        await queryInterface.changeColumn('JobProgressFlows', 'action', { type: Sequelize.STRING, allowNull: true });
        await queryInterface.addColumn('JobProgressFlows', 'choices', { type: Sequelize.STRING, allowNull: true });
        await queryInterface.renameColumn('JobProgressFlows', 'comments', 'comment');
        await queryInterface.addColumn('JobProgressFlows', 'authorAccountAgencyId', {
            type: Sequelize.INTEGER,
            allowNull: false
        });
        await queryInterface.addColumn('JobProgressFlows', 'lastUpdateAgentAccountAgencyId', {
            type: Sequelize.INTEGER,
            allowNull: false
        });
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.renameColumn('JobProgressFlows', 'agencyJobActionSettingId', 'jobActionSettingId');
        await queryInterface.changeColumn('JobProgressFlows', 'action', { type: Sequelize.STRING, allowNull: false });
        await queryInterface.removeColumn('JobProgressFlows', 'choices');
        await queryInterface.renameColumn('JobProgressFlows', 'comment', 'comments');
        await queryInterface.removeColumn('JobProgressFlows', 'authorAccountAgencyId');
        await queryInterface.removeColumn('JobProgressFlows', 'lastUpdateAgentAccountAgencyId');
    }
};

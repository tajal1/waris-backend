'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn('AgencyClients', 'salesAgentAccountAgencyId', {
            type: Sequelize.INTEGER,
            allowNull: false
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn('AgencyClients', 'salesAgentAccountAgencyId');
    }
};

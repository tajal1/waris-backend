'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn('Jobs', 'agencyId', {
            type: Sequelize.INTEGER,
            isRequired: true
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn('Jobs', 'agencyId');
    }
};

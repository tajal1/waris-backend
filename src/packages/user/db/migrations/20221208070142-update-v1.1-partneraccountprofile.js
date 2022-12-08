'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.dropTable('PartnerAccountProfileAgencies');
    },

    async down(queryInterface, Sequelize) {
        return Promise.resolve(true);
    }
};

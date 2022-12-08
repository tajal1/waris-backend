'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.dropTable('AgencyProfessionalSkillAgencySkillLevels');
    },

    async down(queryInterface, Sequelize) {
        return Promise.resolve(true);
    }
};

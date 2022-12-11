'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn('PartnerAccountJobRecommendations', 'expiryDate', {
            type: Sequelize.DATE,
            allowNull: false
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn('PartnerAccountJobRecommendations', 'expiryDate');
    }
};

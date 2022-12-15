'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.changeColumn('PartnerInvoices', 'issuanceDate', {
            type: Sequelize.INTEGER.UNSIGNED,
            allowNull: false
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.changeColumn('PartnerInvoices', 'issuanceDate', {
            type: Sequelize.DATE,
            allowNull: false
        });
    }
};

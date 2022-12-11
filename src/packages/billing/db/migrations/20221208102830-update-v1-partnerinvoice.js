'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn('PartnerInvoices', 'jobId', { type: Sequelize.INTEGER, allowNull: false });
        await queryInterface.addColumn('PartnerInvoices', 'agencyId', { type: Sequelize.INTEGER, allowNull: false });
        await queryInterface.addColumn('PartnerInvoices', 'issuanceDate', { type: Sequelize.DATE, allowNull: true });
        await queryInterface.addColumn('PartnerInvoices', 'remarks', { type: Sequelize.STRING, allowNull: true });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn('PartnerInvoices', 'jobId');
        await queryInterface.removeColumn('PartnerInvoices', 'agencyId');
        await queryInterface.removeColumn('PartnerInvoices', 'issuanceDate');
        await queryInterface.removeColumn('PartnerInvoices', 'remarks');
    }
};

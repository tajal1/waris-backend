'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.renameColumn('Quotations', 'estCost', 'estSubTotal');
        await queryInterface.addColumn('Quotations', 'taxRate', { type: Sequelize.INTEGER, allowNull: false });
        await queryInterface.addColumn('Quotations', 'tax', { type: Sequelize.INTEGER, allowNull: true });
        await queryInterface.changeColumn('Quotations', 'issuanceDate', {
            type: Sequelize.INTEGER.UNSIGNED,
            allowNull: false
        });
        await queryInterface.changeColumn('Quotations', 'validUntil', {
            type: Sequelize.INTEGER.UNSIGNED,
            allowNull: false
        });
        await queryInterface.changeColumn('Quotations', 'contractPeriodStart', {
            type: Sequelize.INTEGER.UNSIGNED,
            allowNull: false
        });
        await queryInterface.changeColumn('Quotations', 'contractPeriodEnd', {
            type: Sequelize.INTEGER.UNSIGNED,
            allowNull: false
        });
        await queryInterface.removeColumn('Quotations', 'partnerAccountAgencyId');
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.renameColumn('Quotations', 'estSubTotal', 'estCost');
        await queryInterface.removeColumn('Quotations', 'taxRate');
        await queryInterface.removeColumn('Quotations', 'tax');

        await queryInterface.changeColumn('Quotations', 'issuanceDate', {
            type: Sequelize.DATE,
            allowNull: false
        });
        await queryInterface.changeColumn('Quotations', 'validUntil', {
            type: Sequelize.DATE,
            allowNull: false
        });
        await queryInterface.changeColumn('Quotations', 'contractPeriodStart', {
            type: Sequelize.DATE,
            allowNull: false
        });
        await queryInterface.changeColumn('Quotations', 'contractPeriodEnd', {
            type: Sequelize.DATE,
            allowNull: false
        });
        await queryInterface.addColumn('Quotations', 'partnerAccountAgencyId', {
            type: Sequelize.INTEGER,
            allowNull: false
        });
    }
};

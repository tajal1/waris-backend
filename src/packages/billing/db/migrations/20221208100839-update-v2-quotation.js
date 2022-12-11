'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn('Quotations', 'agentAccountAgencyId', {
            type: Sequelize.INTEGER,
            allowNull: false
        });
        await queryInterface.addColumn('Quotations', 'partnerAccountAgencyIds', {
            type: Sequelize.STRING,
            allowNull: false
        });
        await queryInterface.addColumn('Quotations', 'clientName', { type: Sequelize.STRING, allowNull: false });
        await queryInterface.changeColumn('SaleMonths', 'estCost', { type: Sequelize.INTEGER, allowNull: false });
        await queryInterface.addColumn('Quotations', 'unitTerm', { type: Sequelize.STRING, allowNull: false });
        await queryInterface.addColumn('Quotations', 'costingRemarks', { type: Sequelize.STRING, allowNull: false });
        await queryInterface.addColumn('Quotations', 'contractType', { type: Sequelize.STRING, allowNull: true });
        await queryInterface.changeColumn('SaleMonths', 'contractPeriodEnd', { type: Sequelize.DATE, allowNull: true });
        await queryInterface.addColumn('Quotations', 'isArchived', { type: Sequelize.BOOLEAN, allowNull: false });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn('Quotations', 'agentAccountAgencyId');
        await queryInterface.removeColumn('Quotations', 'partnerAccountAgencyIds');
        await queryInterface.removeColumn('Quotations', 'clientName');
        await queryInterface.changeColumn('SaleMonths', 'estCost', { type: Sequelize.STRING, allowNull: false });
        await queryInterface.removeColumn('Quotations', 'unitTerm');
        await queryInterface.removeColumn('Quotations', 'costingRemarks');
        await queryInterface.removeColumn('Quotations', 'contractType');
        await queryInterface.changeColumn('SaleMonths', 'contractPeriodEnd', {
            type: Sequelize.DATE,
            allowNull: false
        });
        await queryInterface.removeColumn('Quotations', 'isArchived');
    }
};

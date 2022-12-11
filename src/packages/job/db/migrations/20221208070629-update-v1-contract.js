'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.renameColumn('Contracts', 'rewordUnitRemarks', 'rewardUnitRemarks');
        await queryInterface.renameColumn('Contracts', 'isBelowSixMonthWork', 'isBelowSixMonthsWork');
        await queryInterface.renameColumn('Contracts', 'canNotRetirUnitDate', 'cannotRetireUntilDate');
        await queryInterface.addColumn('Contracts', 'isPhysicalWork', {
            type: Sequelize.INTEGER,
            allowNull: false
        });
        await queryInterface.addColumn('Contracts', 'manHoursUnit', {
            type: Sequelize.STRING,
            allowNull: false
        });
        await queryInterface.changeColumn('Contracts', 'rewardPrice', {
            type: Sequelize.INTEGER,
            allowNull: false
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.renameColumn('Contracts', 'rewardUnitRemarks', 'rewordUnitRemarks');
        await queryInterface.renameColumn('Contracts', 'isBelowSixMonthsWork', 'isBelowSixMonthWork');
        await queryInterface.renameColumn('Contracts', 'cannotRetireUntilDate', 'canNotRetirUnitDate');
        await queryInterface.removeColumn('Contracts', 'isPhysicalWork');
        await queryInterface.removeColumn('Contracts', 'manHoursUnit');
        await queryInterface.changeColumn('Contracts', 'rewardPrice', {
            type: Sequelize.STRING,
            allowNull: false
        });
    }
};

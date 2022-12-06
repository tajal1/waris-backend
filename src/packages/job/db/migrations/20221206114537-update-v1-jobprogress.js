'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        // await queryInterface.changeColumn('JobProgresses', 'jobId', { type: Sequelize.INTEGER, allowNull: false });
        await queryInterface.removeConstraint('JobProgresses', 'jobprogresses_ibfk_1');
        // await queryInterface.removeIndex('JobProgresses', 'jobId');
        await queryInterface.addColumn('JobProgresses', 'quotationId', { type: Sequelize.INTEGER, allowNull: true });
        await queryInterface.addColumn('JobProgresses', 'agencyId', { type: Sequelize.INTEGER, allowNull: false });
        await queryInterface.addColumn('JobProgresses', 'agencyClientId', {
            type: Sequelize.INTEGER,
            allowNull: false
        });
        await queryInterface.removeColumn('JobProgresses', 'count');
        await queryInterface.addColumn('JobProgresses', 'latestJobProgressFlowId', {
            type: Sequelize.INTEGER,
            allowNull: false
        });
    },
    async down(queryInterface, Sequelize) {
        // await queryInterface.changeColumn('JobProgresses', 'jobId', {
        //     type: Sequelize.INTEGER,
        //     allowNull: false,
        //     references: {
        //         model: 'Jobs',
        //         key: 'id'
        //     }
        // });
        await queryInterface.addConstraint('JobProgresses', {
            fields: ['jobId'],
            type: 'foreign key',
            references: {
                table: 'Jobs',
                field: 'id'
            }
        });
        await queryInterface.removeColumn('JobProgresses', 'quotationId');
        await queryInterface.removeColumn('JobProgresses', 'agencyId');
        await queryInterface.removeColumn('JobProgresses', 'agencyClientId');
        await queryInterface.addColumn('JobProgresses', 'count', { type: Sequelize.INTEGER, allowNull: false });
        await queryInterface.removeColumn('JobProgresses', 'latestJobProgressFlowId');
    }
};

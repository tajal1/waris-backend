'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        // await queryInterface.changeColumn('JobSalesAgents', 'jobId', { type: Sequelize.INTEGER, allowNull: false });
        await queryInterface.removeConstraint('JobSalesAgents', 'jobsalesagents_ibfk_1');
        // await queryInterface.removeIndex('JobSalesAgents', 'jobId');
    },
    async down(queryInterface, Sequelize) {
        // await queryInterface.addIndex('JobSalesAgents', { fields: ['jobId'] });
        // await queryInterface.changeColumn('JobSalesAgents', 'jobId', {
        //     type: Sequelize.INTEGER,
        //     allowNull: false,
        //     references: {
        //         model: 'Jobs',
        //         key: 'id'
        //     }
        // });
        await queryInterface.addConstraint('JobSalesAgents', {
            fields: ['jobId'],
            type: 'foreign key',
            references: {
                table: 'Jobs',
                field: 'id'
            }
        });
    }
};

'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('JobProgresses', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            jobId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'Jobs',
                    key: 'id'
                },
                references: {
                    model: 'JobProgressFlows',
                    key: 'id'
                }
            },
            partnerAccountAgencyId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'Jobs',
                    key: 'id'
                },
                references: {
                    model: 'JobProgressFlows',
                    key: 'id'
                }
            },
            latestJobProgressFlowId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'Jobs',
                    key: 'id'
                },
                references: {
                    model: 'JobProgressFlows',
                    key: 'id'
                }
            },
            count: {
                type: Sequelize.INTEGER,
                allowNull: true,
                references: {
                    model: 'Jobs',
                    key: 'id'
                },
                references: {
                    model: 'JobProgressFlows',
                    key: 'id'
                }
            },
            createdAt: {
                allowNull: false,
                type: Sequelize.DATE,
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
            },
            updatedAt: {
                allowNull: false,
                type: Sequelize.DATE,
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
            }
        });
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.dropTable('JobProgresses');
    }
};

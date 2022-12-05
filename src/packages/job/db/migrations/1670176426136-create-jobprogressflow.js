'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('JobProgressFlows', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            jobProgressId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'JobProgresses',
                    key: 'id'
                }
            },
            jobActionSettingId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'AgencyJobActionSettings',
                    key: 'id'
                }
            },
            previousJobProgressFlowId: {
                type: Sequelize.INTEGER,
                allowNull: false
                // references: {
                //     model: 'PreviousJobProgressFlows',
                //     key: 'id'
                // }
            },
            action: {
                type: Sequelize.STRING,
                allowNull: true
            },
            choise: {
                type: Sequelize.STRING,
                allowNull: true
            },
            comments: {
                type: Sequelize.STRING,
                allowNull: true
            },
            authorAccountAgencyId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'AgencyJobActionSettings',
                    key: 'id'
                }
            },
            lastUpdateAgentAccountAgencyId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'AgentAccountAgencies',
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
        await queryInterface.dropTable('JobProgressFlows');
    }
};

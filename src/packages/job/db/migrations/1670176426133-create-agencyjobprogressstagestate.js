'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('AgencyJobProgressStageStates', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            jobProgressStageId: {
                type: Sequelize.INTEGER,
                allowNull: true,
                references: {
                    model: 'AgencyJobProgressStages',
                    key: 'id'
                }
            },
            name: {
                type: Sequelize.STRING,
                allowNull: true,
                references: {
                    model: 'AgencyJobProgressStages',
                    key: 'id'
                }
            },
            tag: {
                type: Sequelize.STRING,
                allowNull: true,
                references: {
                    model: 'AgencyJobProgressStages',
                    key: 'id'
                }
            },
            isDefault: {
                type: Sequelize.BOOLEAN,
                allowNull: false,
                references: {
                    model: 'AgencyJobProgressStages',
                    key: 'id'
                }
            },
            isDeletable: {
                type: Sequelize.BOOLEAN,
                allowNull: false,
                references: {
                    model: 'AgencyJobProgressStages',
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
        await queryInterface.dropTable('AgencyJobProgressStageStates');
    }
};

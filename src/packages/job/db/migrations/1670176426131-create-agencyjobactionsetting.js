'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('AgencyJobActionSettings', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            srcJobProgressStageStateId: {
                type: Sequelize.INTEGER,
                allowNull: true,
                references: {
                    model: 'AgencyJobProgressStageStates',
                    key: 'id'
                },
                references: {
                    model: 'AgencyJobActionSettingGroups',
                    key: 'id'
                }
            },
            jobActionSettingGroupId: {
                type: Sequelize.INTEGER,
                allowNull: true,
                references: {
                    model: 'AgencyJobProgressStageStates',
                    key: 'id'
                },
                references: {
                    model: 'AgencyJobActionSettingGroups',
                    key: 'id'
                }
            },
            name: {
                type: Sequelize.STRING,
                allowNull: true,
                references: {
                    model: 'AgencyJobProgressStageStates',
                    key: 'id'
                },
                references: {
                    model: 'AgencyJobActionSettingGroups',
                    key: 'id'
                }
            },
            type: {
                type: Sequelize.STRING,
                allowNull: true,
                references: {
                    model: 'AgencyJobProgressStageStates',
                    key: 'id'
                },
                references: {
                    model: 'AgencyJobActionSettingGroups',
                    key: 'id'
                }
            },
            description: {
                type: Sequelize.STRING,
                allowNull: true,
                references: {
                    model: 'AgencyJobProgressStageStates',
                    key: 'id'
                },
                references: {
                    model: 'AgencyJobActionSettingGroups',
                    key: 'id'
                }
            },
            isNotChoiseble: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'AgencyJobProgressStageStates',
                    key: 'id'
                },
                references: {
                    model: 'AgencyJobActionSettingGroups',
                    key: 'id'
                },
                defaultValue: 'false'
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
        await queryInterface.dropTable('AgencyJobActionSettings');
    }
};

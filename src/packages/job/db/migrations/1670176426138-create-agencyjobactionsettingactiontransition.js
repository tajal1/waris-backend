'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('AgencyJobActionSettingActionTransitions', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            agencyJobActionSettingId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'AgencyJobActionSettings',
                    key: 'id'
                }
            },
            name: { type: Sequelize.STRING, allowNull: false },
            destJobProgressStageStateId: {
                type: Sequelize.INTEGER,
                allowNull: true,
                references: {
                    model: 'AgencyJobProgressStageStates',
                    key: 'id'
                }
            },
            comment: { type: Sequelize.STRING, allowNull: true },
            choices: { type: Sequelize.STRING, allowNull: true },
            agencyMessageTemplateId: { type: Sequelize.INTEGER, allowNull: true },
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
        await queryInterface.dropTable('AgencyJobActionSettingActionTransitions');
    }
};

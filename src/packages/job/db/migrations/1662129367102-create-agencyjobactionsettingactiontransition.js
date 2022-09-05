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
            agencyJobActionSettingId: { type: Sequelize.INTEGER, isRequired: true },
            destJobProgressStageStateId: { type: Sequelize.INTEGER, isRequired: true },
            actions: { type: Sequelize.STRING, isRequired: true },
            agencyMessageTemplateId: { type: Sequelize.INTEGER, isRequired: true },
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

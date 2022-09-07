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
            agencyJobActionSettingId: { type: Sequelize.INTEGER, allowNull: false },
            destJobProgressStageStateId: { type: Sequelize.INTEGER, allowNull: false },
            actions: { type: Sequelize.STRING, allowNull: false },
            agencyMessageTemplateId: { type: Sequelize.INTEGER, allowNull: false },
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

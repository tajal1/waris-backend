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
            jobProgressStageId: { type: Sequelize.INTEGER, isRequired: true },
            name: { type: Sequelize.STRING, isRequired: true },
            tag: { type: Sequelize.STRING, isRequired: true },
            isDefault: { type: Sequelize.BOOLEAN, isRequired: false },
            isDeletable: { type: Sequelize.BOOLEAN, isRequired: false },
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

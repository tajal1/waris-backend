'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('ChangeLogDetails', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            agencyChangeLogId: { type: Sequelize.INTEGER, isRequired: true },
            service: { type: Sequelize.STRING, isRequired: true },
            model: { type: Sequelize.STRING, isRequired: true },
            modelId: { type: Sequelize.INTEGER, isRequired: true },
            logTimeStamp: { type: Sequelize.INTEGER, isRequired: true },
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
        await queryInterface.dropTable('ChangeLogDetails');
    }
};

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
            agencyChangeLogId: { type: Sequelize.INTEGER, allowNull: false },
            service: { type: Sequelize.STRING, allowNull: false },
            model: { type: Sequelize.STRING, allowNull: false },
            modelId: { type: Sequelize.INTEGER, allowNull: false },
            logTimeStamp: { type: Sequelize.INTEGER, allowNull: false },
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

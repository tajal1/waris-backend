'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('ThreadMessageReadStatuses', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            threadMessageId: { type: Sequelize.INTEGER, isRequired: true },
            userId: { type: Sequelize.INTEGER, isRequired: true },
            group: { type: Sequelize.STRING, isRequired: true },
            isRead: { type: Sequelize.BOOLEAN, isRequired: true },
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
        await queryInterface.dropTable('ThreadMessageReadStatuses');
    }
};

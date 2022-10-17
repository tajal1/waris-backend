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
            threadMessageId: { type: Sequelize.INTEGER, allowNull: false },
            userId: { type: Sequelize.INTEGER, allowNull: false },
            group: { type: Sequelize.STRING, allowNull: false },
            isRead: { type: Sequelize.BOOLEAN, allowNull: false },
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

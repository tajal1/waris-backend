'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('ChangeLogAttributes', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            changeLogDetailId: { type: Sequelize.INTEGER, allowNull: false },
            attribute: { type: Sequelize.STRING, allowNull: false },
            oldData: { type: Sequelize.STRING, allowNull: false },
            newData: { type: Sequelize.STRING, allowNull: false },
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
        await queryInterface.dropTable('ChangeLogAttributes');
    }
};

'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('MessageRecipientGroups', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            agencyId: { type: Sequelize.INTEGER, isRequired: true },
            name: { type: Sequelize.STRING, isRequired: true },
            displayGroupId: { type: Sequelize.INTEGER, isRequired: true },
            status: { type: Sequelize.STRING, isRequired: true },
            isDefault: { type: Sequelize.BOOLEAN, isRequired: true },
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
        await queryInterface.dropTable('MessageRecipientGroups');
    }
};

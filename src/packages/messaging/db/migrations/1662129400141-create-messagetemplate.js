'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('MessageTemplates', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            agencyId: { type: Sequelize.INTEGER, isRequired: true },
            name: { type: Sequelize.STRING, isRequired: true },
            tag: { type: Sequelize.STRING, isRequired: false },
            isDefault: { type: Sequelize.BOOLEAN, isRequired: true },
            status: { type: Sequelize.STRING, isRequired: true },
            msgTitle: { type: Sequelize.STRING, isRequired: true },
            msgBody: { type: Sequelize.STRING, isRequired: true },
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
        await queryInterface.dropTable('MessageTemplates');
    }
};

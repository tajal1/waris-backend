'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('ThreadDraftAttachments', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            threadDraftId: { type: Sequelize.INTEGER, isRequired: true },
            attachmentName: { type: Sequelize.STRING, isRequired: true },
            attachmentURL: { type: Sequelize.STRING, isRequired: true },
            isDeleted: { type: Sequelize.BOOLEAN, isRequired: true },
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
        await queryInterface.dropTable('ThreadDraftAttachments');
    }
};

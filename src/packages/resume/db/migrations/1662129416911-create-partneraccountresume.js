'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('PartnerAccountResumes', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            partnerAccountId: { type: Sequelize.INTEGER, isRequired: true },
            fileName: { type: Sequelize.STRING, isRequired: true },
            tags: { type: Sequelize.STRING, isRequired: true },
            type: { type: Sequelize.STRING, isRequired: true },
            uploadDate: { type: Sequelize.DATE, isRequired: true },
            fileURL: { type: Sequelize.STRING, isRequired: true },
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
        await queryInterface.dropTable('PartnerAccountResumes');
    }
};

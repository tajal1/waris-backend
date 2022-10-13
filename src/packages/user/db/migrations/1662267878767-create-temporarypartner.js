'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('TemporaryPartners', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            email: { type: Sequelize.STRING, allowNull: false },
            isEmailVerified: { type: Sequelize.BOOLEAN, allowNull: true, defaultValue: false },
            isAgreedTerms: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
            isAgreedPDSTerms: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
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
        await queryInterface.dropTable('TemporaryPartners');
    }
};

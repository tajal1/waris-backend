'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('PartnerAccountProfiles', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            partnerAccountId: { type: Sequelize.INTEGER, isRequired: true },
            firstName: { type: Sequelize.STRING, isRequired: true },
            lastName: { type: Sequelize.STRING, isRequired: true },
            firstNameFurigana: { type: Sequelize.STRING, isRequired: true },
            lastNameFurigana: { type: Sequelize.STRING, isRequired: true },
            corporateName: { type: Sequelize.STRING, isRequired: true },
            dateOfBirth: { type: Sequelize.DATE, isRequired: true },
            sex: { type: Sequelize.STRING, isRequired: true },
            zipCode: { type: Sequelize.STRING, isRequired: true },
            prefecture: { type: Sequelize.STRING, isRequired: true },
            address: { type: Sequelize.STRING, isRequired: true },
            nearestStation: { type: Sequelize.STRING, isRequired: true },
            phone: { type: Sequelize.STRING, isRequired: true },
            profileImageURL: { type: Sequelize.STRING, isRequired: true },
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
        await queryInterface.dropTable('PartnerAccountProfiles');
    }
};

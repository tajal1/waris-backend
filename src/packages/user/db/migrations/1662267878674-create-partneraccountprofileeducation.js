'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('PartnerAccountProfileEducations', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            partnerAccountProfileId: {
                type: Sequelize.INTEGER,
                isRequired: true,
                references: {
                    model: 'PartnerAccountProfiles',
                    key: 'id'
                }
            },
            degree: { type: Sequelize.STRING, isRequired: true },
            enrollmentYear: { type: Sequelize.DATE, isRequired: true },
            passingYear: { type: Sequelize.DATE, isRequired: true },
            school: { type: Sequelize.STRING, isRequired: true },
            department: { type: Sequelize.STRING, isRequired: true },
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
        await queryInterface.dropTable('PartnerAccountProfileEducations');
    }
};

'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('PartnerAccountProfileAgencies', {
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
            agencyId: {
                type: Sequelize.INTEGER,
                isRequired: true,
                references: {
                    model: 'Agencies',
                    key: 'id'
                }
            },
            profilePrivacy: { type: Sequelize.STRING, isRequired: true, defaultValue: 'private' },
            isNotShared: { type: Sequelize.BOOLEAN, isRequired: true, defaultValue: false },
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
        await queryInterface.dropTable('PartnerAccountProfileAgencies');
    }
};

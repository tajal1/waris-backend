'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('PartnerAccountProfileProfessionalSkills', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            partnerAccountProfileId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'PartnerAccountProfiles',
                    key: 'id'
                }
            },
            agencyProfessionalSkillId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'AgencyProfessionalSkills',
                    key: 'id'
                }
            },
            agencySkillLevelId: {
                type: Sequelize.INTEGER,
                allowNull: true,
                references: {
                    model: 'AgencySkillLevels',
                    key: 'id'
                }
            },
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
        await queryInterface.dropTable('PartnerAccountProfileProfessionalSkills');
    }
};

'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('AgencyProfessionalSkills', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            agencyId: {
                type: Sequelize.INTEGER,
                isRequired: true,
                references: {
                    model: 'Agencies',
                    key: 'id'
                }
            },
            agencyProfessionalSkillId: {
                type: Sequelize.INTEGER,
                isRequired: true,
                references: {
                    model: 'PartnerAccountProfileProfessionalSkills',
                    key: 'id'
                },
                references: {
                    model: 'AgencyProfessionalSkillAgencySkillLevels',
                    key: 'id'
                },
                references: {
                    model: 'AgencyProfessionalSkills',
                    key: 'id'
                },
                references: {
                    model: 'AgencyProfessionalSkills',
                    key: 'id'
                }
            },
            name: { type: Sequelize.STRING, isRequired: false },
            tag: { type: Sequelize.STRING, isRequired: true },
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
        await queryInterface.dropTable('AgencyProfessionalSkills');
    }
};

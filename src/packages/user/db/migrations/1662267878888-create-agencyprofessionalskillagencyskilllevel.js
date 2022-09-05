'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('AgencyProfessionalSkillAgencySkillLevels', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            agencyProfessionalSkillId: {
                type: Sequelize.INTEGER,
                isRequired: true,
                references: {
                    model: 'AgencyProfessionalSkills',
                    key: 'id'
                }
            },
            agencySkillLevelId: { type: Sequelize.INTEGER, isRequired: true },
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
        await queryInterface.dropTable('AgencyProfessionalSkillAgencySkillLevels');
    }
};

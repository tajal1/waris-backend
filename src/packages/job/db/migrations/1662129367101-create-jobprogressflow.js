'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('JobProgressFlows', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            jobProgressId: {
                type: Sequelize.INTEGER,
                isRequired: true,
                references: {
                    model: 'JobProgresses',
                    key: 'id'
                }
            },
            jobActionSettingId: { type: Sequelize.INTEGER, isRequired: true },
            previousJobProgressFlowId: { type: Sequelize.INTEGER, isRequired: false },
            action: { type: Sequelize.STRING, isRequired: true },
            comments: { type: Sequelize.STRING, isRequired: true },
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
        await queryInterface.dropTable('JobProgressFlows');
    }
};

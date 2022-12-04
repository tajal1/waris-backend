'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('JobProgressEvalutions', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            jobProgressId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'JobProgresses',
                    key: 'id'
                }
            },
            date: {
                type: Sequelize.DATE,
                allowNull: false,
                references: {
                    model: 'JobProgresses',
                    key: 'id'
                }
            },
            filter: {
                type: Sequelize.STRING,
                allowNull: false,
                references: {
                    model: 'JobProgresses',
                    key: 'id'
                }
            },
            evalution: {
                type: Sequelize.INTEGER,
                allowNull: true,
                references: {
                    model: 'JobProgresses',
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
        await queryInterface.dropTable('JobProgressEvalutions');
    }
};

'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('PermissionGroupTables', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            permissionGroupId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'PermissionGroups',
                    key: 'id'
                }
            },
            permissionTableId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'PermissionTables',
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
        await queryInterface.dropTable('PermissionGroupTables');
    }
};

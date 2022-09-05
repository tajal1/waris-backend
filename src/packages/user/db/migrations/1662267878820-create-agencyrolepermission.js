'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('AgencyRolePermissions', {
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
            rolePermissionId: {
                type: Sequelize.INTEGER,
                isRequired: false,
                unique: 'true',
                references: {
                    model: 'RolePermissions',
                    key: 'id'
                }
            },
            roleId: {
                type: Sequelize.INTEGER,
                isRequired: true,
                references: {
                    model: 'Roles',
                    key: 'id'
                }
            },
            isDisabled: { type: Sequelize.BOOLEAN, isRequired: true, defaultValue: false },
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
        await queryInterface.dropTable('AgencyRolePermissions');
    }
};

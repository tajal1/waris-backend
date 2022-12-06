'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('Contracts', {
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
            contractType: {
                type: Sequelize.STRING,
                allowNull: false
            },
            contractOpsType: {
                type: Sequelize.STRING,
                allowNull: false
            },
            contractDate: {
                type: Sequelize.DATE,
                allowNull: false
            },
            opsPeriodStart: {
                type: Sequelize.INTEGER,
                allowNull: false
            },
            opsPeriodEnd: {
                type: Sequelize.DATE,
                allowNull: false
            },
            isFortyDayPriorAlert: {
                type: Sequelize.INTEGER,
                allowNull: false,
                defaultValue: false
            },
            alertDate: {
                type: Sequelize.DATE,
                allowNull: true
            },
            rewordUnit: {
                type: Sequelize.STRING,
                allowNull: false
            },
            rewordUnitRemarks: {
                type: Sequelize.STRING,
                allowNull: false
            },
            rewardPrice: {
                type: Sequelize.STRING,
                allowNull: false
            },
            manHours: {
                type: Sequelize.INTEGER,
                allowNull: false
            },
            opsDetails: {
                type: Sequelize.STRING,
                allowNull: true
            },
            isExpensePayment: {
                type: Sequelize.INTEGER,
                allowNull: false
            },
            businessMemo: {
                type: Sequelize.STRING,
                allowNull: true
            },
            shouldCheckOpsReport: {
                type: Sequelize.INTEGER,
                allowNull: false
            },
            isNoWithholdingTax: {
                type: Sequelize.INTEGER,
                allowNull: false
            },
            isDirectEmployment: {
                type: Sequelize.INTEGER,
                allowNull: false
            },
            isPhysicallyEmployment: {
                type: Sequelize.INTEGER,
                allowNull: false
            },
            billingMemo: {
                type: Sequelize.STRING,
                allowNull: true
            },
            isBelowSixMonthWork: {
                type: Sequelize.INTEGER,
                allowNull: false
            },
            canNotRetirUnitDate: {
                type: Sequelize.DATE,
                allowNull: true
            },
            retirementDate: {
                type: Sequelize.DATE,
                allowNull: true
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
        await queryInterface.dropTable('Contracts');
    }
};

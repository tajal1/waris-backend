'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('Contacts', {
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
            contactType: {
                type: Sequelize.STRING,
                allowNull: false,
                references: {
                    model: 'JobProgresses',
                    key: 'id'
                }
            },
            contactOpsType: {
                type: Sequelize.STRING,
                allowNull: false,
                references: {
                    model: 'JobProgresses',
                    key: 'id'
                }
            },
            contactDate: {
                type: Sequelize.DATE,
                allowNull: false,
                references: {
                    model: 'JobProgresses',
                    key: 'id'
                }
            },
            opsPeriodStart: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'JobProgresses',
                    key: 'id'
                }
            },
            opsPeriodEnd: {
                type: Sequelize.DATE,
                allowNull: false,
                references: {
                    model: 'JobProgresses',
                    key: 'id'
                }
            },
            isFortyDayPriorAlert: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'JobProgresses',
                    key: 'id'
                },
                defaultValue: 'false'
            },
            alertDate: {
                type: Sequelize.DATE,
                allowNull: true,
                references: {
                    model: 'JobProgresses',
                    key: 'id'
                }
            },
            rewordUnit: {
                type: Sequelize.STRING,
                allowNull: false,
                references: {
                    model: 'JobProgresses',
                    key: 'id'
                }
            },
            rewordUnitRemarks: {
                type: Sequelize.STRING,
                allowNull: false,
                references: {
                    model: 'JobProgresses',
                    key: 'id'
                }
            },
            rewardPrice: {
                type: Sequelize.STRING,
                allowNull: false,
                references: {
                    model: 'JobProgresses',
                    key: 'id'
                }
            },
            manHours: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'JobProgresses',
                    key: 'id'
                }
            },
            opsDetails: {
                type: Sequelize.STRING,
                allowNull: true,
                references: {
                    model: 'JobProgresses',
                    key: 'id'
                }
            },
            isExpensePayment: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'JobProgresses',
                    key: 'id'
                }
            },
            businessMemo: {
                type: Sequelize.STRING,
                allowNull: true,
                references: {
                    model: 'JobProgresses',
                    key: 'id'
                }
            },
            shouldCheckOpsReport: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'JobProgresses',
                    key: 'id'
                }
            },
            isNoWithholdingTax: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'JobProgresses',
                    key: 'id'
                }
            },
            isDirectEmployment: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'JobProgresses',
                    key: 'id'
                }
            },
            isPhysicallyEmployment: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'JobProgresses',
                    key: 'id'
                }
            },
            billingMemo: {
                type: Sequelize.STRING,
                allowNull: true,
                references: {
                    model: 'JobProgresses',
                    key: 'id'
                }
            },
            isBelowSixMonthWork: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'JobProgresses',
                    key: 'id'
                }
            },
            canNotRetirUnitDate: {
                type: Sequelize.DATE,
                allowNull: true,
                references: {
                    model: 'JobProgresses',
                    key: 'id'
                }
            },
            retirementDate: {
                type: Sequelize.DATE,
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
        await queryInterface.dropTable('Contacts');
    }
};

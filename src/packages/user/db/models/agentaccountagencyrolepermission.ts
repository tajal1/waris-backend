'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    agentAccountAgencyId: DataTypes.INTEGER,
    agencyRolePermissionId: DataTypes.INTEGER
};

module.exports = (sequelize: any, DataTypes: any) => {
    class AgentAccountAgencyRolePermission extends Model {
        static associate(models: any) {
            AgentAccountAgencyRolePermission.belongsTo(models.AgencyRolePermission, {
                as: 'agencyRolePermission'
            });
            AgentAccountAgencyRolePermission.belongsTo(models.AgentAccountAgency, {
                as: 'agentAccountAgency'
            });
        }

        public static getModelById(id: number, include?: any) {
            return AgentAccountAgencyRolePermission.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return AgentAccountAgencyRolePermission.findOne(query);
        }

        public static getModelCollection(query: any) {
            return AgentAccountAgencyRolePermission.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
            if (data.agencyRolePermissionId) model.agencyRolePermissionId = +data.agencyRolePermissionId;

            return AgentAccountAgencyRolePermission.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
            if (data.agencyRolePermissionId) model.agencyRolePermissionId = +data.agencyRolePermissionId;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return AgentAccountAgencyRolePermission.destroy({ where, transaction });
        }
    }
    AgentAccountAgencyRolePermission.init(Attributes, {
        sequelize,
        modelName: 'AgentAccountAgencyRolePermission'
    });
    return AgentAccountAgencyRolePermission;
};

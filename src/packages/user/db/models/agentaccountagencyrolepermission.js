'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class AgentAccountAgencyRolePermission extends Model {
        static associate(models) {
            AgentAccountAgencyRolePermission.belongsTo(models.AgencyRolePermission, {
                as: 'agencyRolePermission'
            });
            AgentAccountAgencyRolePermission.belongsTo(models.AgentAccountAgency, {
                as: 'agentAccountAgency'
            });
        }
    }
    AgentAccountAgencyRolePermission.init(
        {
            agentAccountAgencyId: DataTypes.INTEGER,
            agencyRolePermissionId: DataTypes.INTEGER
        },
        {
            sequelize,
            modelName: 'AgentAccountAgencyRolePermission'
        }
    );
    AgentAccountAgencyRolePermission.getAgentAccountAgencyRolePermissionById = (id, include = null) => {
        return AgentAccountAgencyRolePermission.findByPk(id, { include });
    };
    AgentAccountAgencyRolePermission.getAgentAccountAgencyRolePermission = (query) => {
        return AgentAccountAgencyRolePermission.findOne(query);
    };
    AgentAccountAgencyRolePermission.getAgentAccountAgencyRolePermissions = (query) => {
        return AgentAccountAgencyRolePermission.findAndCountAll(query);
    };
    AgentAccountAgencyRolePermission.createAgentAccountAgencyRolePermission = (data) => {
        const model = {};
        if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
        if (data.agencyRolePermissionId) model.agencyRolePermissionId = +data.agencyRolePermissionId;

        return AgentAccountAgencyRolePermission.create(model);
    };
    AgentAccountAgencyRolePermission.updateAgentAccountAgencyRolePermission = (model, data) => {
        if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
        if (data.agencyRolePermissionId) model.agencyRolePermissionId = +data.agencyRolePermissionId;

        return model.save();
    };
    AgentAccountAgencyRolePermission.deleteAgentAccountAgencyRolePermission = (where) => {
        return AgentAccountAgencyRolePermission.destroy({ where });
    };
    return AgentAccountAgencyRolePermission;
};

'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    agentAccountId: DataTypes.INTEGER,
    agencyId: DataTypes.INTEGER
};

module.exports = (sequelize: any, DataTypes: any) => {
    class AgentAccountAgency extends Model {
        static associate(models: any) {
            AgentAccountAgency.hasMany(models.PartnerAccountAgencyAgentAccountAgencyMemo, {
                as: 'partnerAccountAgencyAgentAccountAgencyMemos',
                sourceKey: 'id',
                foreignKey: 'agentAccountAgencyId'
            });
            AgentAccountAgency.hasMany(models.AgentAccountAgencyRolePermission, {
                as: 'agentAccountAgencyRolePermissions',
                sourceKey: 'id',
                foreignKey: 'agentAccountAgencyId'
            });
            AgentAccountAgency.hasMany(models.AgencyClientContactMemo, {
                as: 'agencyClientContactMemos',
                sourceKey: 'id',
                foreignKey: 'agentAccountAgencyId'
            });
            AgentAccountAgency.hasMany(models.AgencyClientMemo, {
                as: 'agencyClientMemos',
                sourceKey: 'id',
                foreignKey: 'agentAccountAgencyId'
            });
            AgentAccountAgency.hasMany(models.AgentAccountAgencyPartnerAccountAgencyFavorite, {
                as: 'agentAccountAgencyPartnerAccountAgencyFavorites',
                sourceKey: 'id',
                foreignKey: 'agentAccountAgencyId'
            });
            AgentAccountAgency.hasMany(models.AgentAccountAgencyCounselingTimeSlot, {
                as: 'agentAccountAgencyCounselingTimeSlots',
                sourceKey: 'id',
                foreignKey: 'agentAccountAgencyId'
            });
            AgentAccountAgency.hasMany(models.AgencyClient, {
                as: 'salesAgentInAgencyClients',
                sourceKey: 'id',
                foreignKey: 'salesAgentAccountAgencyId'
            });
            AgentAccountAgency.hasMany(models.AgencyClient, {
                as: 'authorInAgencyClients',
                sourceKey: 'id',
                foreignKey: 'authorAgentAccountAgencyId'
            });
            AgentAccountAgency.hasMany(models.AgencyClient, {
                as: 'lastUpdatedInAgencyClients',
                sourceKey: 'id',
                foreignKey: 'lastUpdateAgentAccountAgencyId'
            });
            AgentAccountAgency.hasMany(models.AgencyClientContact, {
                as: 'salesAgentInAgencyClientContacts',
                sourceKey: 'id',
                foreignKey: 'salesAgentAccountAgencyId'
            });
            AgentAccountAgency.hasMany(models.AgencyClientContact, {
                as: 'authorInAgencyClientContacts',
                sourceKey: 'id',
                foreignKey: 'authorAgentAccountAgencyId'
            });
            AgentAccountAgency.hasMany(models.AgencyClientContact, {
                as: 'lastUpdatedInAgencyClientContacts',
                sourceKey: 'id',
                foreignKey: 'lastUpdateAgentAccountAgencyId'
            });
            AgentAccountAgency.hasMany(models.MeetingSchedule, {
                as: 'meetingSchedules',
                sourceKey: 'id',
                foreignKey: 'agentAccountAgencyId'
            });
            AgentAccountAgency.hasMany(models.PartnerAccountAgencyCounselingMemo, {
                as: 'partnerAccountAgencyCounselingMemos',
                sourceKey: 'id',
                foreignKey: 'agentAccountAgencyId'
            });
            AgentAccountAgency.belongsTo(models.Agency, {
                as: 'agency'
            });
            AgentAccountAgency.belongsTo(models.AgentAccount, {
                as: 'agentAccount'
            });
        }

        public static getModelById(id: number, include?: any) {
            return AgentAccountAgency.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return AgentAccountAgency.findOne(query);
        }

        public static getModelCollection(query: any) {
            return AgentAccountAgency.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.agentAccountId) model.agentAccountId = +data.agentAccountId;
            if (data.agencyId) model.agencyId = +data.agencyId;

            return AgentAccountAgency.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.agentAccountId) model.agentAccountId = +data.agentAccountId;
            if (data.agencyId) model.agencyId = +data.agencyId;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return AgentAccountAgency.destroy({ where, transaction });
        }
    }
    AgentAccountAgency.init(Attributes, {
        sequelize,
        modelName: 'AgentAccountAgency'
    });
    return AgentAccountAgency;
};

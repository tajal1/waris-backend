'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    partnerAccountId: DataTypes.INTEGER,
    agencyId: DataTypes.INTEGER,
    counselorAgentAccountAgencyId: DataTypes.INTEGER
};

module.exports = (sequelize: any, DataTypes: any) => {
    class PartnerAccountAgency extends Model {
        static associate(models: any) {
            PartnerAccountAgency.hasMany(models.PartnerAccountAgencyAgentAccountAgencyMemo, {
                as: 'partnerAccountAgencyAgentAccountAgencyMemos',
                sourceKey: 'id',
                foreignKey: 'partnerAccountAgencyId'
            });
            PartnerAccountAgency.hasMany(models.AgentAccountAgencyPartnerAccountAgencyFavorite, {
                as: 'agentAccountAgencyPartnerAccountAgencyFavorites',
                sourceKey: 'id',
                foreignKey: 'partnerAccountId'
            });
            PartnerAccountAgency.hasMany(models.MeetingSchedule, {
                as: 'meetingSchedules',
                sourceKey: 'id',
                foreignKey: 'partnerAccountAgencyId'
            });
            PartnerAccountAgency.hasMany(models.PartnerAccountAgencyCounselingMemo, {
                as: 'partnerAccountAgencyCounselingMemos',
                sourceKey: 'id',
                foreignKey: 'partnerAccountAgencyId'
            });
            PartnerAccountAgency.hasMany(models.PartnerAccountJob, {
                as: 'partnerAccountJobs',
                sourceKey: 'id',
                foreignKey: 'partnerAccountAgencyId'
            });
            PartnerAccountAgency.belongsTo(models.Agency, {
                as: 'agency'
            });
            PartnerAccountAgency.belongsTo(models.PartnerAccount, {
                as: 'partnerAccount'
            });
        }

        public static getModelById(id: number, include?: any) {
            return PartnerAccountAgency.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return PartnerAccountAgency.findOne(query);
        }

        public static getModelCollection(query: any) {
            return PartnerAccountAgency.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.partnerAccountId) model.partnerAccountId = +data.partnerAccountId;
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.counselorAgentAccountAgencyId)
                model.counselorAgentAccountAgencyId = +data.counselorAgentAccountAgencyId;

            return PartnerAccountAgency.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.partnerAccountId) model.partnerAccountId = +data.partnerAccountId;
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.counselorAgentAccountAgencyId)
                model.counselorAgentAccountAgencyId = +data.counselorAgentAccountAgencyId;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return PartnerAccountAgency.destroy({ where, transaction });
        }
    }
    PartnerAccountAgency.init(Attributes, {
        sequelize,
        modelName: 'PartnerAccountAgency'
    });
    return PartnerAccountAgency;
};

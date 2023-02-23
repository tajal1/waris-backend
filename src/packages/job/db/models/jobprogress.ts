'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    jobId: DataTypes.STRING,
    quotationId: DataTypes.INTEGER,
    agencyId: DataTypes.INTEGER,
    agencyClientId: DataTypes.INTEGER,
    salesAgentAccountAgencyId: DataTypes.INTEGER,
    counselorAgentAccountAgencyId: DataTypes.INTEGER,
    partnerAccountAgencyId: DataTypes.INTEGER,
    isRecommended: DataTypes.BOOLEAN,
    latestJobProgressFlowId: DataTypes.INTEGER
};

module.exports = (sequelize: any, DataTypes: any) => {
    class JobProgress extends Model {
        static associate(models: any) {
            JobProgress.hasMany(models.JobProgressFlow, {
                as: 'jobProgressFlows',
                sourceKey: 'id',
                foreignKey: 'jobProgressId'
            });
            JobProgress.hasMany(models.Contract, {
                as: 'contracts',
                sourceKey: 'id',
                foreignKey: 'jobProgressId'
            });
            JobProgress.hasMany(models.JobProgressEvaluation, {
                as: 'jobProgressEvaluations',
                sourceKey: 'id',
                foreignKey: 'jobProgressId'
            });
            JobProgress.hasMany(models.JobProgressMemo, {
                as: 'jobProgressMemos',
                sourceKey: 'id',
                foreignKey: 'jobProgressId'
            });
            JobProgress.hasMany(models.PartnerContractIntention, {
                as: 'partnerContractIntentions',
                sourceKey: 'id',
                foreignKey: 'jobProgressId'
            });
        }

        public static getModelById(id: number, include?: any) {
            return JobProgress.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return JobProgress.findOne(query);
        }

        public static getModelCollection(query: any) {
            return JobProgress.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.jobId) model.jobId = data.jobId;
            if (data.quotationId) model.quotationId = +data.quotationId;
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.agencyClientId) model.agencyClientId = +data.agencyClientId;
            if (data.salesAgentAccountAgencyId) model.salesAgentAccountAgencyId = +data.salesAgentAccountAgencyId;
            if (data.counselorAgentAccountAgencyId)
                model.counselorAgentAccountAgencyId = +data.counselorAgentAccountAgencyId;
            if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
            if ('isRecommended' in data) model.isRecommended = data.isRecommended;
            if (data.latestJobProgressFlowId) model.latestJobProgressFlowId = +data.latestJobProgressFlowId;

            return JobProgress.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.jobId) model.jobId = data.jobId;
            if (data.quotationId) model.quotationId = +data.quotationId;
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.agencyClientId) model.agencyClientId = +data.agencyClientId;
            if (data.salesAgentAccountAgencyId) model.salesAgentAccountAgencyId = +data.salesAgentAccountAgencyId;
            if (data.counselorAgentAccountAgencyId)
                model.counselorAgentAccountAgencyId = +data.counselorAgentAccountAgencyId;
            if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
            if ('isRecommended' in data) model.isRecommended = data.isRecommended;
            if (data.latestJobProgressFlowId) model.latestJobProgressFlowId = +data.latestJobProgressFlowId;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return JobProgress.destroy({ where, transaction });
        }
    }
    JobProgress.init(Attributes, {
        sequelize,
        modelName: 'JobProgress'
    });
    return JobProgress;
};

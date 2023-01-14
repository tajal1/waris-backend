'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    jobProgressId: DataTypes.INTEGER,
    agencyJobActionSettingId: DataTypes.INTEGER,
    previousJobProgressFlowId: DataTypes.INTEGER,
    action: DataTypes.STRING,
    choices: DataTypes.JSON,
    comments: DataTypes.TEXT,
    createdAt: DataTypes.DATE,
    authorAccountAgencyId: DataTypes.INTEGER,
    updatedAt: DataTypes.DATE,
    lastUpdateUserId: DataTypes.INTEGER,
    lastUpdateUserGroup: DataTypes.ENUM('SYSTEM', 'AGENT', 'PARTNER')
};

module.exports = (sequelize: any, DataTypes: any) => {
    class JobProgressFlow extends Model {
        static associate(models: any) {
            JobProgressFlow.hasOne(models.JobProgressFlow, {
                as: 'nextJobProgressFlow',
                sourceKey: 'id',
                foreignKey: 'previousJobProgressFlowId'
            });
            JobProgressFlow.belongsTo(models.AgencyJobActionSetting, {
                as: 'agencyJobActionSetting'
            });
            JobProgressFlow.belongsTo(models.JobProgress, {
                as: 'jobProgress'
            });
            JobProgressFlow.belongsTo(models.JobProgressFlow, {
                as: 'previousJobProgressFlow'
            });
        }

        public static getModelById(id: number, include?: any) {
            return JobProgressFlow.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return JobProgressFlow.findOne(query);
        }

        public static getModelCollection(query: any) {
            return JobProgressFlow.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.jobProgressId) model.jobProgressId = +data.jobProgressId;
            if (data.agencyJobActionSettingId) model.agencyJobActionSettingId = +data.agencyJobActionSettingId;
            if (data.previousJobProgressFlowId) model.previousJobProgressFlowId = +data.previousJobProgressFlowId;
            if (data.action) model.action = data.action;
            if (data.choices) model.choices = data.choices;
            if (data.comments) model.comments = data.comments;
            if (data.createdAt) model.createdAt = data.createdAt;
            if (data.authorAccountAgencyId) model.authorAccountAgencyId = +data.authorAccountAgencyId;
            if (data.updatedAt) model.updatedAt = data.updatedAt;
            if (data.lastUpdateUserId) model.lastUpdateUserId = +data.lastUpdateUserId;
            if (data.lastUpdateUserGroup) model.lastUpdateUserGroup = data.lastUpdateUserGroup;

            return JobProgressFlow.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.jobProgressId) model.jobProgressId = +data.jobProgressId;
            if (data.agencyJobActionSettingId) model.agencyJobActionSettingId = +data.agencyJobActionSettingId;
            if (data.previousJobProgressFlowId) model.previousJobProgressFlowId = +data.previousJobProgressFlowId;
            if (data.action) model.action = data.action;
            if (data.choices) model.choices = data.choices;
            if (data.comments) model.comments = data.comments;
            if (data.createdAt) model.createdAt = data.createdAt;
            if (data.authorAccountAgencyId) model.authorAccountAgencyId = +data.authorAccountAgencyId;
            if (data.updatedAt) model.updatedAt = data.updatedAt;
            if (data.lastUpdateUserId) model.lastUpdateUserId = +data.lastUpdateUserId;
            if (data.lastUpdateUserGroup) model.lastUpdateUserGroup = data.lastUpdateUserGroup;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return JobProgressFlow.destroy({ where, transaction });
        }
    }
    JobProgressFlow.init(Attributes, {
        sequelize,
        modelName: 'JobProgressFlow'
    });
    return JobProgressFlow;
};

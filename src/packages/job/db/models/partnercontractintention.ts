'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    jobProgressId: DataTypes.INTEGER,
    partnerAccountAgencyId: DataTypes.INTEGER,
    opsPeriodStart: DataTypes.DATE,
    opsPeriodEnd: DataTypes.DATE,
    isIntended: DataTypes.BOOLEAN
};

module.exports = (sequelize: any, DataTypes: any) => {
    class PartnerContractIntention extends Model {
        static associate(models: any) {
            PartnerContractIntention.hasOne(models.Contract, {
                as: 'contract',
                sourceKey: 'id',
                foreignKey: 'partnerContractIntentionId'
            });
            PartnerContractIntention.belongsTo(models.JobProgress, {
                as: 'jobProgress'
            });
        }

        public static getModelById(id: number, include?: any) {
            return PartnerContractIntention.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return PartnerContractIntention.findOne(query);
        }

        public static getModelCollection(query: any) {
            return PartnerContractIntention.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.jobProgressId) model.jobProgressId = +data.jobProgressId;
            if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
            if (data.opsPeriodStart) model.opsPeriodStart = data.opsPeriodStart;
            if (data.opsPeriodEnd) model.opsPeriodEnd = data.opsPeriodEnd;
            if ('isIntended' in data) model.isIntended = data.isIntended;

            return PartnerContractIntention.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.jobProgressId) model.jobProgressId = +data.jobProgressId;
            if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
            if (data.opsPeriodStart) model.opsPeriodStart = data.opsPeriodStart;
            if (data.opsPeriodEnd) model.opsPeriodEnd = data.opsPeriodEnd;
            if ('isIntended' in data) model.isIntended = data.isIntended;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return PartnerContractIntention.destroy({ where, transaction });
        }
    }
    PartnerContractIntention.init(Attributes, {
        sequelize,
        modelName: 'PartnerContractIntention'
    });
    return PartnerContractIntention;
};

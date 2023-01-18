'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    partnerAccountId: DataTypes.INTEGER,
    partnerAccountAgencyId: DataTypes.INTEGER,
    jobId: DataTypes.STRING,
    jobProgressId: DataTypes.INTEGER,
    approach: DataTypes.ENUM('RECOMMENDATION', 'APPLICATION'),
    expiry: DataTypes.DATE
};

module.exports = (sequelize: any, DataTypes: any) => {
    class PartnerAccountJob extends Model {
        static associate(models: any) {
            PartnerAccountJob.belongsTo(models.PartnerAccount, {
                as: 'partnerAccount'
            });
            PartnerAccountJob.belongsTo(models.PartnerAccountAgency, {
                as: 'partnerAccountAgency'
            });
        }

        public static getModelById(id: number, include?: any) {
            return PartnerAccountJob.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return PartnerAccountJob.findOne(query);
        }

        public static getModelCollection(query: any) {
            return PartnerAccountJob.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.partnerAccountId) model.partnerAccountId = +data.partnerAccountId;
            if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
            if (data.jobId) model.jobId = data.jobId;
            if (data.jobProgressId) model.jobProgressId = +data.jobProgressId;
            if (data.approach) model.approach = data.approach;
            if (data.expiry) model.expiry = data.expiry;

            return PartnerAccountJob.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.partnerAccountId) model.partnerAccountId = +data.partnerAccountId;
            if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
            if (data.jobId) model.jobId = data.jobId;
            if (data.jobProgressId) model.jobProgressId = +data.jobProgressId;
            if (data.approach) model.approach = data.approach;
            if (data.expiry) model.expiry = data.expiry;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return PartnerAccountJob.destroy({ where, transaction });
        }
    }
    PartnerAccountJob.init(Attributes, {
        sequelize,
        modelName: 'PartnerAccountJob'
    });
    return PartnerAccountJob;
};

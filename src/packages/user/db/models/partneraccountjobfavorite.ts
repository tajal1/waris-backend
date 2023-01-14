'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    partnerAccountId: DataTypes.INTEGER,
    jobId: DataTypes.STRING
};

module.exports = (sequelize: any, DataTypes: any) => {
    class PartnerAccountJobFavorite extends Model {
        static associate(models: any) {
            PartnerAccountJobFavorite.belongsTo(models.PartnerAccount, {
                as: 'partnerAccount'
            });
        }

        public static getModelById(id: number, include?: any) {
            return PartnerAccountJobFavorite.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return PartnerAccountJobFavorite.findOne(query);
        }

        public static getModelCollection(query: any) {
            return PartnerAccountJobFavorite.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.partnerAccountId) model.partnerAccountId = +data.partnerAccountId;
            if (data.jobId) model.jobId = data.jobId;

            return PartnerAccountJobFavorite.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.partnerAccountId) model.partnerAccountId = +data.partnerAccountId;
            if (data.jobId) model.jobId = data.jobId;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return PartnerAccountJobFavorite.destroy({ where, transaction });
        }
    }
    PartnerAccountJobFavorite.init(Attributes, {
        sequelize,
        modelName: 'PartnerAccountJobFavorite'
    });
    return PartnerAccountJobFavorite;
};

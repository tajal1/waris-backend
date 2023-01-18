'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    partnerAccountResumeId: DataTypes.INTEGER,
    agencyId: DataTypes.INTEGER
};

module.exports = (sequelize: any, DataTypes: any) => {
    class PartnerAccountResumeAgency extends Model {
        static associate(models: any) {
            PartnerAccountResumeAgency.belongsTo(models.Agency, {
                as: 'agency'
            });
        }

        public static getModelById(id: number, include?: any) {
            return PartnerAccountResumeAgency.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return PartnerAccountResumeAgency.findOne(query);
        }

        public static getModelCollection(query: any) {
            return PartnerAccountResumeAgency.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.partnerAccountResumeId) model.partnerAccountResumeId = +data.partnerAccountResumeId;
            if (data.agencyId) model.agencyId = +data.agencyId;

            return PartnerAccountResumeAgency.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.partnerAccountResumeId) model.partnerAccountResumeId = +data.partnerAccountResumeId;
            if (data.agencyId) model.agencyId = +data.agencyId;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return PartnerAccountResumeAgency.destroy({ where, transaction });
        }
    }
    PartnerAccountResumeAgency.init(Attributes, {
        sequelize,
        modelName: 'PartnerAccountResumeAgency'
    });
    return PartnerAccountResumeAgency;
};

'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    quotationId: DataTypes.INTEGER,
    partnerAccountAgencyId: DataTypes.INTEGER
};

module.exports = (sequelize: any, DataTypes: any) => {
    class QuotationPartner extends Model {
        static associate(models: any) {
            QuotationPartner.belongsTo(models.Quotation, {
                as: 'quotation'
            });
        }

        public static getModelById(id: number, include?: any) {
            return QuotationPartner.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return QuotationPartner.findOne(query);
        }

        public static getModelCollection(query: any) {
            return QuotationPartner.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.quotationId) model.quotationId = +data.quotationId;
            if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;

            return QuotationPartner.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.quotationId) model.quotationId = +data.quotationId;
            if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return QuotationPartner.destroy({ where, transaction });
        }
    }
    QuotationPartner.init(Attributes, {
        sequelize,
        modelName: 'QuotationPartner'
    });
    return QuotationPartner;
};

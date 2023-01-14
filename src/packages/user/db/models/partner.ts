'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    email: DataTypes.STRING,
    isEmailVerified: DataTypes.BOOLEAN,
    isAgreedTerms: DataTypes.BOOLEAN,
    isAgreedPDSTerms: DataTypes.BOOLEAN
};

module.exports = (sequelize: any, DataTypes: any) => {
    class Partner extends Model {
        static associate(models: any) {
            Partner.hasMany(models.PartnerAccount, {
                as: 'partnerAccounts',
                sourceKey: 'id',
                foreignKey: 'partnerId'
            });
        }

        public static getModelById(id: number, include?: any) {
            return Partner.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return Partner.findOne(query);
        }

        public static getModelCollection(query: any) {
            return Partner.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.email) model.email = data.email;
            if ('isEmailVerified' in data) model.isEmailVerified = data.isEmailVerified;
            if ('isAgreedTerms' in data) model.isAgreedTerms = data.isAgreedTerms;
            if ('isAgreedPDSTerms' in data) model.isAgreedPDSTerms = data.isAgreedPDSTerms;

            return Partner.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.email) model.email = data.email;
            if ('isEmailVerified' in data) model.isEmailVerified = data.isEmailVerified;
            if ('isAgreedTerms' in data) model.isAgreedTerms = data.isAgreedTerms;
            if ('isAgreedPDSTerms' in data) model.isAgreedPDSTerms = data.isAgreedPDSTerms;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return Partner.destroy({ where, transaction });
        }
    }
    Partner.init(Attributes, {
        sequelize,
        modelName: 'Partner'
    });
    return Partner;
};

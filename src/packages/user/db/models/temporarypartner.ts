'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    email: DataTypes.STRING,
    isEmailVerified: DataTypes.BOOLEAN,
    isAgreedTerms: DataTypes.BOOLEAN,
    isAgreedPDSTerms: DataTypes.BOOLEAN
};

module.exports = (sequelize: any, DataTypes: any) => {
    class TemporaryPartner extends Model {
        static associate(models: any) {}

        public static getModelById(id: number, include?: any) {
            return TemporaryPartner.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return TemporaryPartner.findOne(query);
        }

        public static getModelCollection(query: any) {
            return TemporaryPartner.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.email) model.email = data.email;
            if ('isEmailVerified' in data) model.isEmailVerified = data.isEmailVerified;
            if ('isAgreedTerms' in data) model.isAgreedTerms = data.isAgreedTerms;
            if ('isAgreedPDSTerms' in data) model.isAgreedPDSTerms = data.isAgreedPDSTerms;

            return TemporaryPartner.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.email) model.email = data.email;
            if ('isEmailVerified' in data) model.isEmailVerified = data.isEmailVerified;
            if ('isAgreedTerms' in data) model.isAgreedTerms = data.isAgreedTerms;
            if ('isAgreedPDSTerms' in data) model.isAgreedPDSTerms = data.isAgreedPDSTerms;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return TemporaryPartner.destroy({ where, transaction });
        }
    }
    TemporaryPartner.init(Attributes, {
        sequelize,
        modelName: 'TemporaryPartner'
    });
    return TemporaryPartner;
};

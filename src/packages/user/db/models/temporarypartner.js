'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class TemporaryPartner extends Model {
        static associate(models) {}
    }
    TemporaryPartner.init(
        {
            email: DataTypes.STRING,
            isEmailVerified: DataTypes.BOOLEAN,
            isAgreedTerms: DataTypes.BOOLEAN,
            isAgreedPDSTerms: DataTypes.BOOLEAN
        },
        {
            sequelize,
            modelName: 'TemporaryPartner'
        }
    );
    TemporaryPartner.getTemporaryPartnerById = (id, include = null) => {
        return TemporaryPartner.findByPk(id, { include });
    };
    TemporaryPartner.getTemporaryPartner = (query) => {
        return TemporaryPartner.findOne(query);
    };
    TemporaryPartner.getTemporaryPartners = (query) => {
        return TemporaryPartner.findAndCountAll(query);
    };
    TemporaryPartner.createTemporaryPartner = (data) => {
        const model = {};
        if (data.email) model.email = data.email;
        if (data.isEmailVerified) model.isEmailVerified = data.isEmailVerified;
        if (data.isAgreedTerms) model.isAgreedTerms = data.isAgreedTerms;
        if (data.isAgreedPDSTerms) model.isAgreedPDSTerms = data.isAgreedPDSTerms;

        return TemporaryPartner.create(model);
    };
    TemporaryPartner.updateTemporaryPartner = (model, data) => {
        if (data.email) model.email = data.email;
        if (data.isEmailVerified) model.isEmailVerified = data.isEmailVerified;
        if (data.isAgreedTerms) model.isAgreedTerms = data.isAgreedTerms;
        if (data.isAgreedPDSTerms) model.isAgreedPDSTerms = data.isAgreedPDSTerms;

        return model.save();
    };
    TemporaryPartner.deleteTemporaryPartner = (where) => {
        return TemporaryPartner.destroy({ where });
    };
    return TemporaryPartner;
};

'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class Partner extends Model {
        static associate(models) {
            Partner.hasMany(models.PartnerAccount, {
                as: 'partnerAccounts',
                sourceKey: 'id',
                foreignKey: 'partnerId'
            });
        }
    }
    Partner.init(
        {
            email: DataTypes.STRING,
            isEmailVerified: DataTypes.BOOLEAN,
            isAgreedTerms: DataTypes.BOOLEAN,
            isAgreedPDSTerms: DataTypes.BOOLEAN
        },
        {
            sequelize,
            modelName: 'Partner'
        }
    );
    Partner.getPartnerById = (id, include = null) => {
        return Partner.findByPk(id, { include });
    };
    Partner.getPartner = (query) => {
        return Partner.findOne(query);
    };
    Partner.getPartners = (query) => {
        return Partner.findAndCountAll(query);
    };
    Partner.createPartner = (data) => {
        const model = {};
        if (data.email) model.email = data.email;
        if ('isEmailVerified' in data) model.isEmailVerified = data.isEmailVerified;
        if ('isAgreedTerms' in data) model.isAgreedTerms = data.isAgreedTerms;
        if ('isAgreedPDSTerms' in data) model.isAgreedPDSTerms = data.isAgreedPDSTerms;

        return Partner.create(model);
    };
    Partner.updatePartner = (model, data) => {
        if (data.email) model.email = data.email;
        if ('isEmailVerified' in data) model.isEmailVerified = data.isEmailVerified;
        if ('isAgreedTerms' in data) model.isAgreedTerms = data.isAgreedTerms;
        if ('isAgreedPDSTerms' in data) model.isAgreedPDSTerms = data.isAgreedPDSTerms;

        return model.save();
    };
    Partner.deletePartner = (where) => {
        return Partner.destroy({ where });
    };
    return Partner;
};

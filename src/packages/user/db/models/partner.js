'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class Partner extends Model {
        static associate(models) {
            Partner.hasMany(models.PartnerAccount, {
                as: 'partnerAccounts',
                referenceKey: 'id',
                foreignKey: 'partnerId'
            });
        }
    }
    Partner.init(
        {
            email: DataTypes.STRING,
            isEmailVerified: DataTypes.STRING,
            isAgreedTerms: DataTypes.STRING,
            isAgreedPDSTerms: DataTypes.STRING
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
        var model = {};
        if (data.email) model.email = data.email;
        if (data.isEmailVerified) model.isEmailVerified = data.isEmailVerified;
        if (data.isAgreedTerms) model.isAgreedTerms = data.isAgreedTerms;
        if (data.isAgreedPDSTerms) model.isAgreedPDSTerms = data.isAgreedPDSTerms;

        return Partner.create(model);
    };
    Partner.updatePartner = (model, data) => {
        if (data.email) model.email = data.email;
        if (data.isEmailVerified) model.isEmailVerified = data.isEmailVerified;
        if (data.isAgreedTerms) model.isAgreedTerms = data.isAgreedTerms;
        if (data.isAgreedPDSTerms) model.isAgreedPDSTerms = data.isAgreedPDSTerms;

        return model.save();
    };
    Partner.deletePartner = (where) => {
        return Partner.destroy({ where });
    };
    return Partner;
};

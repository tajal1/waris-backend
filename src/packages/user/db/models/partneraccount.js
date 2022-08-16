'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class PartnerAccount extends Model {
        static associate(models) {
            PartnerAccount.belongsTo(models.Partner, { as: 'partner', referenceKey: 'id', foreignKey: 'partnerId' });
            PartnerAccount.hasMany(models.PartnerAccountAgency, {
                as: 'partnerAccountAgencies',
                referenceKey: 'id',
                foreignKey: 'partnerAccountId'
            });
            PartnerAccount.hasMany(models.PartnerAccountProfile, {
                as: 'partnerAccountProfiles',
                referenceKey: 'id',
                foreignKey: 'partnerAccountId'
            });
        }
    }
    PartnerAccount.init(
        {
            partnerId: DataTypes.INTEGER,
            password: DataTypes.STRING,
            lastLogin: DataTypes.STRING
        },
        {
            defaultScope: {
                attributes: {
                    exclude: ['password']
                }
            },
            scopes: {
                withPassword: {}
            },
            sequelize,
            modelName: 'PartnerAccount'
        }
    );
    PartnerAccount.getPartnerAccountById = (id, include = null) => {
        return PartnerAccount.findByPk(id, { include });
    };
    PartnerAccount.getPartnerAccount = (query) => {
        return PartnerAccount.findOne(query);
    };
    PartnerAccount.getPartnerAccounts = (query) => {
        return PartnerAccount.findAndCountAll(query);
    };
    PartnerAccount.createPartnerAccount = (data) => {
        var model = {};
        if (data.partnerId) model.partnerId = data.partnerId;
        if (data.password) model.password = data.password;
        if (data.lastLogin) model.lastLogin = data.lastLogin;

        return PartnerAccount.create(model);
    };
    PartnerAccount.updatePartnerAccount = (model, data) => {
        if (data.partnerId) model.partnerId = data.partnerId;
        if (data.password) model.password = data.password;
        if (data.lastLogin) model.lastLogin = data.lastLogin;

        return model.save();
    };
    PartnerAccount.deletePartnerAccount = (where) => {
        return PartnerAccount.destroy({ where });
    };
    return PartnerAccount;
};

'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class PartnerAccountAgencyDetailedProfile extends Model {
        static associate(models) {
            PartnerAccountAgencyDetailedProfile.belongsTo(models.Agency, {
                as: 'agency'
            });
            PartnerAccountAgencyDetailedProfile.belongsTo(models.PartnerAccount, {
                as: 'partnerAccount'
            });
        }
    }
    PartnerAccountAgencyDetailedProfile.init(
        {
            partnerAccountId: DataTypes.INTEGER,
            agencyId: DataTypes.INTEGER,
            noSQLId: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'PartnerAccountAgencyDetailedProfile'
        }
    );
    PartnerAccountAgencyDetailedProfile.getPartnerAccountAgencyDetailedProfileById = (id, include = null) => {
        return PartnerAccountAgencyDetailedProfile.findByPk(id, { include });
    };
    PartnerAccountAgencyDetailedProfile.getPartnerAccountAgencyDetailedProfile = (query) => {
        return PartnerAccountAgencyDetailedProfile.findOne(query);
    };
    PartnerAccountAgencyDetailedProfile.getPartnerAccountAgencyDetailedProfiles = (query) => {
        return PartnerAccountAgencyDetailedProfile.findAndCountAll(query);
    };
    PartnerAccountAgencyDetailedProfile.createPartnerAccountAgencyDetailedProfile = (data) => {
        const model = {};
        if (data.partnerAccountId) model.partnerAccountId = +data.partnerAccountId;
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.noSQLId) model.noSQLId = data.noSQLId;

        return PartnerAccountAgencyDetailedProfile.create(model);
    };
    PartnerAccountAgencyDetailedProfile.updatePartnerAccountAgencyDetailedProfile = (model, data) => {
        if (data.partnerAccountId) model.partnerAccountId = +data.partnerAccountId;
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.noSQLId) model.noSQLId = data.noSQLId;

        return model.save();
    };
    PartnerAccountAgencyDetailedProfile.deletePartnerAccountAgencyDetailedProfile = (where) => {
        return PartnerAccountAgencyDetailedProfile.destroy({ where });
    };
    return PartnerAccountAgencyDetailedProfile;
};

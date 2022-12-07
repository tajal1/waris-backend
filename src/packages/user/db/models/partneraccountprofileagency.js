'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class PartnerAccountProfileAgency extends Model {
        static associate(models) {
            PartnerAccountProfileAgency.belongsTo(models.Agency, {
                as: 'agency'
            });
        }
    }
    PartnerAccountProfileAgency.init(
        {
            agencyId: DataTypes.INTEGER,
            profilePrivacy: DataTypes.STRING,
            isNotShared: DataTypes.BOOLEAN
        },
        {
            sequelize,
            modelName: 'PartnerAccountProfileAgency'
        }
    );
    PartnerAccountProfileAgency.getPartnerAccountProfileAgencyById = (id, include = null) => {
        return PartnerAccountProfileAgency.findByPk(id, { include });
    };
    PartnerAccountProfileAgency.getPartnerAccountProfileAgency = (query) => {
        return PartnerAccountProfileAgency.findOne(query);
    };
    PartnerAccountProfileAgency.getPartnerAccountProfileAgencies = (query) => {
        return PartnerAccountProfileAgency.findAndCountAll(query);
    };
    PartnerAccountProfileAgency.createPartnerAccountProfileAgency = (data) => {
        const model = {};
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.profilePrivacy) model.profilePrivacy = data.profilePrivacy;
        if (data.isNotShared) model.isNotShared = data.isNotShared;

        return PartnerAccountProfileAgency.create(model);
    };
    PartnerAccountProfileAgency.updatePartnerAccountProfileAgency = (model, data) => {
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.profilePrivacy) model.profilePrivacy = data.profilePrivacy;
        if (data.isNotShared) model.isNotShared = data.isNotShared;

        return model.save();
    };
    PartnerAccountProfileAgency.deletePartnerAccountProfileAgency = (where) => {
        return PartnerAccountProfileAgency.destroy({ where });
    };
    return PartnerAccountProfileAgency;
};

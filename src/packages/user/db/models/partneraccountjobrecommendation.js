'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class PartnerAccountJobRecommendation extends Model {
        static associate(models) {
            PartnerAccountJobRecommendation.belongsTo(models.PartnerAccount, {
                as: 'partnerAccount'
            });
        }
    }
    PartnerAccountJobRecommendation.init(
        {
            partnerAccountId: DataTypes.INTEGER,
            jobId: DataTypes.INTEGER,
            expiry: DataTypes.DATE
        },
        {
            sequelize,
            modelName: 'PartnerAccountJobRecommendation'
        }
    );
    PartnerAccountJobRecommendation.getPartnerAccountJobRecommendationById = (id, include = null) => {
        return PartnerAccountJobRecommendation.findByPk(id, { include });
    };
    PartnerAccountJobRecommendation.getPartnerAccountJobRecommendation = (query) => {
        return PartnerAccountJobRecommendation.findOne(query);
    };
    PartnerAccountJobRecommendation.getPartnerAccountJobRecommendations = (query) => {
        return PartnerAccountJobRecommendation.findAndCountAll(query);
    };
    PartnerAccountJobRecommendation.createPartnerAccountJobRecommendation = (data) => {
        const model = {};
        if (data.partnerAccountId) model.partnerAccountId = +data.partnerAccountId;
        if (data.jobId) model.jobId = +data.jobId;
        if (data.expiry) model.expiry = data.expiry;

        return PartnerAccountJobRecommendation.create(model);
    };
    PartnerAccountJobRecommendation.updatePartnerAccountJobRecommendation = (model, data) => {
        if (data.partnerAccountId) model.partnerAccountId = +data.partnerAccountId;
        if (data.jobId) model.jobId = +data.jobId;
        if (data.expiry) model.expiry = data.expiry;

        return model.save();
    };
    PartnerAccountJobRecommendation.deletePartnerAccountJobRecommendation = (where) => {
        return PartnerAccountJobRecommendation.destroy({ where });
    };
    return PartnerAccountJobRecommendation;
};

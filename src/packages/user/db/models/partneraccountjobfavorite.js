'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class PartnerAccountJobFavorite extends Model {
        static associate(models) {
            PartnerAccountJobFavorite.belongsTo(models.PartnerAccount, {
                as: 'partnerAccount'
            });
        }
    }
    PartnerAccountJobFavorite.init(
        {
            partnerAccountId: DataTypes.INTEGER,
            jobId: DataTypes.INTEGER
        },
        {
            sequelize,
            modelName: 'PartnerAccountJobFavorite'
        }
    );
    PartnerAccountJobFavorite.getPartnerAccountJobFavoriteById = (id, include = null) => {
        return PartnerAccountJobFavorite.findByPk(id, { include });
    };
    PartnerAccountJobFavorite.getPartnerAccountJobFavorite = (query) => {
        return PartnerAccountJobFavorite.findOne(query);
    };
    PartnerAccountJobFavorite.getPartnerAccountJobFavorites = (query) => {
        return PartnerAccountJobFavorite.findAndCountAll(query);
    };
    PartnerAccountJobFavorite.createPartnerAccountJobFavorite = (data) => {
        const model = {};
        if (data.partnerAccountId) model.partnerAccountId = +data.partnerAccountId;
        if (data.jobId) model.jobId = +data.jobId;

        return PartnerAccountJobFavorite.create(model);
    };
    PartnerAccountJobFavorite.updatePartnerAccountJobFavorite = (model, data) => {
        if (data.partnerAccountId) model.partnerAccountId = +data.partnerAccountId;
        if (data.jobId) model.jobId = +data.jobId;

        return model.save();
    };
    PartnerAccountJobFavorite.deletePartnerAccountJobFavorite = (where) => {
        return PartnerAccountJobFavorite.destroy({ where });
    };
    return PartnerAccountJobFavorite;
};

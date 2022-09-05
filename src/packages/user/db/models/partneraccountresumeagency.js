'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class PartnerAccountResumeAgency extends Model {
        static associate(models) {
            PartnerAccountResumeAgency.belongsTo(models.Agency, {
                as: 'agency'
            });
        }
    }
    PartnerAccountResumeAgency.init(
        {
            partnerAccountResumeId: DataTypes.INTEGER,
            agencyId: DataTypes.INTEGER
        },
        {
            sequelize,
            modelName: 'PartnerAccountResumeAgency'
        }
    );
    PartnerAccountResumeAgency.getPartnerAccountResumeAgencyById = (id, include = null) => {
        return PartnerAccountResumeAgency.findByPk(id, { include });
    };
    PartnerAccountResumeAgency.getPartnerAccountResumeAgency = (query) => {
        return PartnerAccountResumeAgency.findOne(query);
    };
    PartnerAccountResumeAgency.getPartnerAccountResumeAgencies = (query) => {
        return PartnerAccountResumeAgency.findAndCountAll(query);
    };
    PartnerAccountResumeAgency.createPartnerAccountResumeAgency = (data) => {
        const model = {};
        if (data.partnerAccountResumeId) model.partnerAccountResumeId = +data.partnerAccountResumeId;
        if (data.agencyId) model.agencyId = +data.agencyId;

        return PartnerAccountResumeAgency.create(model);
    };
    PartnerAccountResumeAgency.updatePartnerAccountResumeAgency = (model, data) => {
        if (data.partnerAccountResumeId) model.partnerAccountResumeId = +data.partnerAccountResumeId;
        if (data.agencyId) model.agencyId = +data.agencyId;

        return model.save();
    };
    PartnerAccountResumeAgency.deletePartnerAccountResumeAgency = (where) => {
        return PartnerAccountResumeAgency.destroy({ where });
    };
    return PartnerAccountResumeAgency;
};

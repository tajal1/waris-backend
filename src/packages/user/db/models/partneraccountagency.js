'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class PartnerAccountAgency extends Model {
        static associate(models) {
            PartnerAccountAgency.belongsTo(models.PartnerAccount, {
                as: 'partnerAccount'
            });
            PartnerAccountAgency.belongsTo(models.Agency, { as: 'agency' });
            PartnerAccountAgency.hasMany(models.PartnerAccountAgencyAgentAccountAgencyMemo, {
                as: 'partnerAccountAgencyAgentAccountAgencyMemos',
                sourceKey: 'id',
                foreignKey: 'partnerAccountAgencyId'
            });
            PartnerAccountAgency.hasMany(models.MeetingSchedule, {
                as: 'meetingSchedules',
                sourceKey: 'id',
                foreignKey: 'partnerAccountAgencyId'
            });
            PartnerAccountAgency.hasMany(models.AgentAccountAgencyPartnerAccountAgencyFavorite, {
                as: 'agentAccountAgencyPartnerAccountAgencyFavorites',
                sourceKey: 'id',
                foreignKey: 'partnerAccountAgencyId'
            });
        }
    }
    PartnerAccountAgency.init(
        {
            partnerAccountId: DataTypes.INTEGER,
            agencyId: DataTypes.INTEGER,
            partnerUID: DataTypes.STRING,
            dateOfRegistration: DataTypes.DATE,
            isFavorite: DataTypes.BOOLEAN,
            lastUpdateAgentAccountAgencyId: DataTypes.INTEGER,
            lastUpdateTimestamp: DataTypes.INTEGER
        },
        {
            sequelize,
            modelName: 'PartnerAccountAgency'
        }
    );
    PartnerAccountAgency.getPartnerAccountAgencyById = (id, include = null) => {
        return PartnerAccountAgency.findByPk(id, { include });
    };
    PartnerAccountAgency.getPartnerAccountAgency = (query) => {
        return PartnerAccountAgency.findOne(query);
    };
    PartnerAccountAgency.getPartnerAccountAgencies = (query) => {
        return PartnerAccountAgency.findAndCountAll(query);
    };
    PartnerAccountAgency.createPartnerAccountAgency = (data) => {
        const model = {};
        if (data.partnerAccountId) model.partnerAccountId = +data.partnerAccountId;
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.partnerUID) model.partnerUID = data.partnerUID;
        if (data.dateOfRegistration) model.dateOfRegistration = data.dateOfRegistration;
        if (data.isFavorite) model.isFavorite = data.isFavorite;
        if (data.lastUpdateAgentAccountAgencyId)
            model.lastUpdateAgentAccountAgencyId = +data.lastUpdateAgentAccountAgencyId;
        if (data.lastUpdateTimestamp) model.lastUpdateTimestamp = +data.lastUpdateTimestamp;

        return PartnerAccountAgency.create(model);
    };
    PartnerAccountAgency.updatePartnerAccountAgency = (model, data) => {
        if (data.partnerAccountId) model.partnerAccountId = +data.partnerAccountId;
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.partnerUID) model.partnerUID = data.partnerUID;
        if (data.dateOfRegistration) model.dateOfRegistration = data.dateOfRegistration;
        if (data.isFavorite) model.isFavorite = data.isFavorite;
        if (data.lastUpdateAgentAccountAgencyId)
            model.lastUpdateAgentAccountAgencyId = +data.lastUpdateAgentAccountAgencyId;
        if (data.lastUpdateTimestamp) model.lastUpdateTimestamp = +data.lastUpdateTimestamp;

        return model.save();
    };
    PartnerAccountAgency.deletePartnerAccountAgency = (where) => {
        return PartnerAccountAgency.destroy({ where });
    };
    return PartnerAccountAgency;
};

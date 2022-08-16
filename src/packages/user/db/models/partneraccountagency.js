'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class PartnerAccountAgency extends Model {
        static associate(models) {
            PartnerAccountAgency.belongsTo(models.PartnerAccount, {
                as: 'partnerAccount',
                referenceKey: 'id',
                foreignKey: 'partnerAccountId'
            });
            PartnerAccountAgency.belongsTo(models.Agency, { as: 'agency', referenceKey: 'id', foreignKey: 'agencyId' });
        }
    }
    PartnerAccountAgency.init(
        {
            partnerAccountId: DataTypes.INTEGER,
            agencyId: DataTypes.INTEGER,
            lastUpdateAgentId: DataTypes.INTEGER,
            lastUpdateTimestamp: DataTypes.STRING,
            partnerUID: DataTypes.STRING,
            dateOfRegistration: DataTypes.DATE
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
        var model = {};
        if (data.partnerAccountId) model.partnerAccountId = data.partnerAccountId;
        if (data.agencyId) model.agencyId = data.agencyId;
        if (data.lastUpdateAgentId) model.lastUpdateAgentId = data.lastUpdateAgentId;
        if (data.lastUpdateTimestamp) model.lastUpdateTimestamp = data.lastUpdateTimestamp;
        if (data.partnerUID) model.partnerUID = data.partnerUID;
        if (data.dateOfRegistration) model.dateOfRegistration = data.dateOfRegistration;

        return PartnerAccountAgency.create(model);
    };
    PartnerAccountAgency.updatePartnerAccountAgency = (model, data) => {
        if (data.partnerAccountId) model.partnerAccountId = data.partnerAccountId;
        if (data.agencyId) model.agencyId = data.agencyId;
        if (data.lastUpdateAgentId) model.lastUpdateAgentId = data.lastUpdateAgentId;
        if (data.lastUpdateTimestamp) model.lastUpdateTimestamp = data.lastUpdateTimestamp;
        if (data.partnerUID) model.partnerUID = data.partnerUID;
        if (data.dateOfRegistration) model.dateOfRegistration = data.dateOfRegistration;

        return model.save();
    };
    PartnerAccountAgency.deletePartnerAccountAgency = (where) => {
        return PartnerAccountAgency.destroy({ where });
    };
    return PartnerAccountAgency;
};

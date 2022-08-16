'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class Agency extends Model {
        static associate(models) {
            Agency.hasMany(models.PartnerAccountAgency, {
                as: 'partnerAccountAgencies',
                referenceKey: 'id',
                foreignKey: 'agencyId',
                onUpdate: 'true',
                onDelete: 'true'
            });
            Agency.hasMany(models.AgentAccountAgency, {
                as: 'agentAccountAgencies',
                referenceKey: 'id',
                foreignKey: 'agencyId',
                onUpdate: 'true',
                onDelete: 'true'
            });
        }
    }
    Agency.init(
        {
            domain: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'Agency'
        }
    );
    Agency.getAgencyById = (id, include = null) => {
        return Agency.findByPk(id, { include });
    };
    Agency.getAgency = (query) => {
        return Agency.findOne(query);
    };
    Agency.getAgencies = (query) => {
        return Agency.findAndCountAll(query);
    };
    Agency.createAgency = (data) => {
        var model = {};
        if (data.domain) model.domain = data.domain;

        return Agency.create(model);
    };
    Agency.updateAgency = (model, data) => {
        if (data.domain) model.domain = data.domain;

        return model.save();
    };
    Agency.deleteAgency = (where) => {
        return Agency.destroy({ where });
    };
    return Agency;
};

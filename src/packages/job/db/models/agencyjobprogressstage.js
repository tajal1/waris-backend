'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class AgencyJobProgressStage extends Model {
        static associate(models) {
            AgencyJobProgressStage.hasMany(models.AgencyJobProgressStageState, {
                as: 'agencyJobProgressStageStates',
                sourceKey: 'id',
                foreignKey: 'agencyJobProgressStageId'
            });
        }
    }
    AgencyJobProgressStage.init(
        {
            agencyId: DataTypes.INTEGER,
            name: DataTypes.STRING,
            tag: DataTypes.STRING,
            isDefault: DataTypes.BOOLEAN,
            isDeletable: DataTypes.BOOLEAN
        },
        {
            sequelize,
            modelName: 'AgencyJobProgressStage'
        }
    );
    AgencyJobProgressStage.getAgencyJobProgressStageById = (id, include = null) => {
        return AgencyJobProgressStage.findByPk(id, { include });
    };
    AgencyJobProgressStage.getAgencyJobProgressStage = (query) => {
        return AgencyJobProgressStage.findOne(query);
    };
    AgencyJobProgressStage.getAgencyJobProgressStages = (query) => {
        return AgencyJobProgressStage.findAndCountAll(query);
    };
    AgencyJobProgressStage.createAgencyJobProgressStage = (data) => {
        const model = {};
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.name) model.name = data.name;
        if (data.tag) model.tag = data.tag;
        if (data.isDefault) model.isDefault = data.isDefault;
        if (data.isDeletable) model.isDeletable = data.isDeletable;

        return AgencyJobProgressStage.create(model);
    };
    AgencyJobProgressStage.updateAgencyJobProgressStage = (model, data) => {
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.name) model.name = data.name;
        if (data.tag) model.tag = data.tag;
        if (data.isDefault) model.isDefault = data.isDefault;
        if (data.isDeletable) model.isDeletable = data.isDeletable;

        return model.save();
    };
    AgencyJobProgressStage.deleteAgencyJobProgressStage = (where) => {
        return AgencyJobProgressStage.destroy({ where });
    };
    return AgencyJobProgressStage;
};

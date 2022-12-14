'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class AgencyJobProgressStageState extends Model {
        static associate(models) {
            AgencyJobProgressStageState.belongsTo(models.AgencyJobProgressStage, { as: 'agencyJobProgressStage' });
            AgencyJobProgressStageState.hasOne(models.AgencyJobActionSetting, {
                as: 'agencyJobActionSetting',
                sourceKey: 'id',
                foreignKey: 'srcJobProgressStageStateId'
            });
            AgencyJobProgressStageState.hasOne(models.AgencyJobActionSettingActionTransition, {
                as: 'agencyJobActionSettingActionTransition',
                sourceKey: 'id',
                foreignKey: 'destJobProgressStageStateId'
            });
        }
    }
    AgencyJobProgressStageState.init(
        {
            agencyJobProgressStageId: DataTypes.INTEGER,
            name: DataTypes.STRING,
            tag: DataTypes.STRING,
            isDefault: DataTypes.BOOLEAN,
            isDeletable: DataTypes.BOOLEAN
        },
        {
            sequelize,
            modelName: 'AgencyJobProgressStageState'
        }
    );
    AgencyJobProgressStageState.getAgencyJobProgressStageStateById = (id, include = null) => {
        return AgencyJobProgressStageState.findByPk(id, { include });
    };
    AgencyJobProgressStageState.getAgencyJobProgressStageState = (query) => {
        return AgencyJobProgressStageState.findOne(query);
    };
    AgencyJobProgressStageState.getAgencyJobProgressStageStates = (query) => {
        return AgencyJobProgressStageState.findAndCountAll(query);
    };
    AgencyJobProgressStageState.createAgencyJobProgressStageState = (data) => {
        const model = {};
        if (data.agencyJobProgressStageId) model.agencyJobProgressStageId = +data.agencyJobProgressStageId;
        if (data.name) model.name = data.name;
        if (data.tag) model.tag = data.tag;
        if (data.isDefault) model.isDefault = data.isDefault;
        if (data.isDeletable) model.isDeletable = data.isDeletable;

        return AgencyJobProgressStageState.create(model);
    };
    AgencyJobProgressStageState.updateAgencyJobProgressStageState = (model, data) => {
        if (data.agencyJobProgressStageId) model.agencyJobProgressStageId = +data.agencyJobProgressStageId;
        if (data.name) model.name = data.name;
        if (data.tag) model.tag = data.tag;
        if (data.isDefault) model.isDefault = data.isDefault;
        if (data.isDeletable) model.isDeletable = data.isDeletable;

        return model.save();
    };
    AgencyJobProgressStageState.deleteAgencyJobProgressStageState = (where) => {
        return AgencyJobProgressStageState.destroy({ where });
    };
    return AgencyJobProgressStageState;
};

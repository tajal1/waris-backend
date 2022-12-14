'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class AgencyJobActionSettingActionTransition extends Model {
        static associate(models) {
            AgencyJobActionSettingActionTransition.belongsTo(models.AgencyJobActionSetting, {
                as: 'agencyJobActionSetting'
            });
            AgencyJobActionSettingActionTransition.belongsTo(models.AgencyJobProgressStageState, {
                as: 'agencyJobProgressStageState',
                foreignKey: 'destJobProgressStageStateId'
            });
        }
    }
    AgencyJobActionSettingActionTransition.init(
        {
            agencyJobActionSettingId: DataTypes.INTEGER,
            name: DataTypes.STRING,
            destJobProgressStageStateId: DataTypes.INTEGER,
            comment: DataTypes.STRING,
            choices: DataTypes.STRING,
            agencyMessageTemplateId: DataTypes.INTEGER
        },
        {
            sequelize,
            modelName: 'AgencyJobActionSettingActionTransition'
        }
    );
    AgencyJobActionSettingActionTransition.getAgencyJobActionSettingActionTransitionById = (id, include = null) => {
        return AgencyJobActionSettingActionTransition.findByPk(id, { include });
    };
    AgencyJobActionSettingActionTransition.getAgencyJobActionSettingActionTransition = (query) => {
        return AgencyJobActionSettingActionTransition.findOne(query);
    };
    AgencyJobActionSettingActionTransition.getAgencyJobActionSettingActionTransitions = (query) => {
        return AgencyJobActionSettingActionTransition.findAndCountAll(query);
    };
    AgencyJobActionSettingActionTransition.createAgencyJobActionSettingActionTransition = (data) => {
        const model = {};
        if (data.agencyJobActionSettingId) model.agencyJobActionSettingId = +data.agencyJobActionSettingId;
        if (data.name) model.name = data.name;
        if (data.destJobProgressStageStateId) model.destJobProgressStageStateId = +data.destJobProgressStageStateId;
        if (data.comment) model.comment = data.comment;
        if (data.choices) model.choices = data.choices;
        if (data.agencyMessageTemplateId) model.agencyMessageTemplateId = +data.agencyMessageTemplateId;

        return AgencyJobActionSettingActionTransition.create(model);
    };
    AgencyJobActionSettingActionTransition.updateAgencyJobActionSettingActionTransition = (model, data) => {
        if (data.agencyJobActionSettingId) model.agencyJobActionSettingId = +data.agencyJobActionSettingId;
        if (data.name) model.name = data.name;
        if (data.destJobProgressStageStateId) model.destJobProgressStageStateId = +data.destJobProgressStageStateId;
        if (data.comment) model.comment = data.comment;
        if (data.choices) model.choices = data.choices;
        if (data.agencyMessageTemplateId) model.agencyMessageTemplateId = +data.agencyMessageTemplateId;

        return model.save();
    };
    AgencyJobActionSettingActionTransition.deleteAgencyJobActionSettingActionTransition = (where) => {
        return AgencyJobActionSettingActionTransition.destroy({ where });
    };
    return AgencyJobActionSettingActionTransition;
};

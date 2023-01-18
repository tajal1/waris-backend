'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    agencyJobActionSettingId: DataTypes.INTEGER,
    name: DataTypes.STRING,
    destJobProgressStageStateId: DataTypes.INTEGER,
    choices: DataTypes.JSON,
    comment: DataTypes.STRING,
    agencyMessageTemplateId: DataTypes.INTEGER
};

module.exports = (sequelize: any, DataTypes: any) => {
    class AgencyJobActionSettingActionTransition extends Model {
        static associate(models: any) {
            AgencyJobActionSettingActionTransition.belongsTo(models.AgencyJobActionSetting, {
                as: 'agencyJobActionSetting'
            });
            AgencyJobActionSettingActionTransition.belongsTo(models.AgencyJobProgressStageState, {
                as: 'destJobProgressStageState'
            });
        }

        public static getModelById(id: number, include?: any) {
            return AgencyJobActionSettingActionTransition.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return AgencyJobActionSettingActionTransition.findOne(query);
        }

        public static getModelCollection(query: any) {
            return AgencyJobActionSettingActionTransition.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.agencyJobActionSettingId) model.agencyJobActionSettingId = +data.agencyJobActionSettingId;
            if (data.name) model.name = data.name;
            if (data.destJobProgressStageStateId) model.destJobProgressStageStateId = +data.destJobProgressStageStateId;
            if (data.choices) model.choices = data.choices;
            if (data.comment) model.comment = data.comment;
            if (data.agencyMessageTemplateId) model.agencyMessageTemplateId = +data.agencyMessageTemplateId;

            return AgencyJobActionSettingActionTransition.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.agencyJobActionSettingId) model.agencyJobActionSettingId = +data.agencyJobActionSettingId;
            if (data.name) model.name = data.name;
            if (data.destJobProgressStageStateId) model.destJobProgressStageStateId = +data.destJobProgressStageStateId;
            if (data.choices) model.choices = data.choices;
            if (data.comment) model.comment = data.comment;
            if (data.agencyMessageTemplateId) model.agencyMessageTemplateId = +data.agencyMessageTemplateId;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return AgencyJobActionSettingActionTransition.destroy({ where, transaction });
        }
    }
    AgencyJobActionSettingActionTransition.init(Attributes, {
        sequelize,
        modelName: 'AgencyJobActionSettingActionTransition'
    });
    return AgencyJobActionSettingActionTransition;
};

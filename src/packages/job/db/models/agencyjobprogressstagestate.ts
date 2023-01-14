'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    agencyJobProgressStageId: DataTypes.INTEGER,
    name: DataTypes.STRING,
    tag: DataTypes.STRING,
    notation: DataTypes.STRING,
    description: DataTypes.TEXT,
    isDefault: DataTypes.BOOLEAN,
    isDeletable: DataTypes.BOOLEAN
};

module.exports = (sequelize: any, DataTypes: any) => {
    class AgencyJobProgressStageState extends Model {
        static associate(models: any) {
            AgencyJobProgressStageState.hasOne(models.AgencyJobActionSetting, {
                as: 'agencyJobActionSettings',
                sourceKey: 'id',
                foreignKey: 'srcJobProgressStageStateId'
            });
            AgencyJobProgressStageState.hasOne(models.AgencyJobActionSettingActionTransition, {
                as: 'agencyJobActionSettingActionTransitions',
                sourceKey: 'id',
                foreignKey: 'destJobProgressStageStateId'
            });
            AgencyJobProgressStageState.belongsTo(models.AgencyJobProgressStage, {
                as: 'agencyJobProgressStage'
            });
        }

        public static getModelById(id: number, include?: any) {
            return AgencyJobProgressStageState.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return AgencyJobProgressStageState.findOne(query);
        }

        public static getModelCollection(query: any) {
            return AgencyJobProgressStageState.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.agencyJobProgressStageId) model.agencyJobProgressStageId = +data.agencyJobProgressStageId;
            if (data.name) model.name = data.name;
            if (data.tag) model.tag = data.tag;
            if (data.notation) model.notation = data.notation;
            if (data.description) model.description = data.description;
            if ('isDefault' in data) model.isDefault = data.isDefault;
            if ('isDeletable' in data) model.isDeletable = data.isDeletable;

            return AgencyJobProgressStageState.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.agencyJobProgressStageId) model.agencyJobProgressStageId = +data.agencyJobProgressStageId;
            if (data.name) model.name = data.name;
            if (data.tag) model.tag = data.tag;
            if (data.notation) model.notation = data.notation;
            if (data.description) model.description = data.description;
            if ('isDefault' in data) model.isDefault = data.isDefault;
            if ('isDeletable' in data) model.isDeletable = data.isDeletable;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return AgencyJobProgressStageState.destroy({ where, transaction });
        }
    }
    AgencyJobProgressStageState.init(Attributes, {
        sequelize,
        modelName: 'AgencyJobProgressStageState'
    });
    return AgencyJobProgressStageState;
};

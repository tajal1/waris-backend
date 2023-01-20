'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    srcJobProgressStageStateId: DataTypes.INTEGER,
    agencyJobActionSettingGroupId: DataTypes.INTEGER,
    name: DataTypes.STRING,
    type: DataTypes.ENUM('execution', 'time', 'custom'),
    description: DataTypes.TEXT,
    isNotCloseable: DataTypes.BOOLEAN
};

module.exports = (sequelize: any, DataTypes: any) => {
    class AgencyJobActionSetting extends Model {
        static associate(models: any) {
            AgencyJobActionSetting.hasMany(models.AgencyJobActionSettingPermissionAgencyRole, {
                as: 'agencyJobActionSettingPermissionAgencyRoles',
                sourceKey: 'id',
                foreignKey: 'agencyJobActionSettingId'
            });
            AgencyJobActionSetting.hasMany(models.AgencyJobActionSettingActionTransition, {
                as: 'agencyJobActionSettingActionTransitions',
                sourceKey: 'id',
                foreignKey: 'agencyJobActionSettingId'
            });
            AgencyJobActionSetting.hasMany(models.JobProgressFlow, {
                as: 'jobProgressFlows',
                sourceKey: 'id',
                foreignKey: 'agencyJobActionSettingId'
            });
            AgencyJobActionSetting.belongsTo(models.AgencyJobActionSettingGroup, {
                as: 'agencyJobActionSettingGroup'
            });
            AgencyJobActionSetting.belongsTo(models.AgencyJobProgressStageState, {
                as: 'srcJobProgressStageState'
            });
        }

        public static getModelById(id: number, include?: any) {
            return AgencyJobActionSetting.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return AgencyJobActionSetting.findOne(query);
        }

        public static getModelCollection(query: any) {
            return AgencyJobActionSetting.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.srcJobProgressStageStateId) model.srcJobProgressStageStateId = +data.srcJobProgressStageStateId;
            if (data.agencyJobActionSettingGroupId)
                model.agencyJobActionSettingGroupId = +data.agencyJobActionSettingGroupId;
            if (data.name) model.name = data.name;
            if (data.type) model.type = data.type;
            if (data.description) model.description = data.description;
            if ('isNotCloseable' in data) model.isNotCloseable = data.isNotCloseable;

            return AgencyJobActionSetting.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.srcJobProgressStageStateId) model.srcJobProgressStageStateId = +data.srcJobProgressStageStateId;
            if (data.agencyJobActionSettingGroupId)
                model.agencyJobActionSettingGroupId = +data.agencyJobActionSettingGroupId;
            if (data.name) model.name = data.name;
            if (data.type) model.type = data.type;
            if (data.description) model.description = data.description;
            if ('isNotCloseable' in data) model.isNotCloseable = data.isNotCloseable;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return AgencyJobActionSetting.destroy({ where, transaction });
        }
    }
    AgencyJobActionSetting.init(Attributes, {
        sequelize,
        modelName: 'AgencyJobActionSetting'
    });
    return AgencyJobActionSetting;
};

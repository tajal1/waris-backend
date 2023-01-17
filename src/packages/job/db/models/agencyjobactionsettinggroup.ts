'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    agencyId: DataTypes.INTEGER,
    name: DataTypes.STRING
};

module.exports = (sequelize: any, DataTypes: any) => {
    class AgencyJobActionSettingGroup extends Model {
        static associate(models: any) {
            AgencyJobActionSettingGroup.hasOne(models.AgencyJobActionSetting, {
                as: 'agencyJobActionSetting',
                sourceKey: 'id',
                foreignKey: 'agencyJobActionSettingGroupId'
            });
        }

        public static getModelById(id: number, include?: any) {
            return AgencyJobActionSettingGroup.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return AgencyJobActionSettingGroup.findOne(query);
        }

        public static getModelCollection(query: any) {
            return AgencyJobActionSettingGroup.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.name) model.name = data.name;

            return AgencyJobActionSettingGroup.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.name) model.name = data.name;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return AgencyJobActionSettingGroup.destroy({ where, transaction });
        }
    }
    AgencyJobActionSettingGroup.init(Attributes, {
        sequelize,
        modelName: 'AgencyJobActionSettingGroup'
    });
    return AgencyJobActionSettingGroup;
};

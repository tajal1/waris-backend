'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    agencyJobActionSettingId: DataTypes.INTEGER,
    agencyRoleId: DataTypes.INTEGER
};

module.exports = (sequelize: any, DataTypes: any) => {
    class AgencyJobActionSettingPermissionAgencyRole extends Model {
        static associate(models: any) {
            AgencyJobActionSettingPermissionAgencyRole.belongsTo(models.AgencyJobActionSetting, {
                as: 'agencyJobActionSetting'
            });
        }

        public static getModelById(id: number, include?: any) {
            return AgencyJobActionSettingPermissionAgencyRole.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return AgencyJobActionSettingPermissionAgencyRole.findOne(query);
        }

        public static getModelCollection(query: any) {
            return AgencyJobActionSettingPermissionAgencyRole.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.agencyJobActionSettingId) model.agencyJobActionSettingId = +data.agencyJobActionSettingId;
            if (data.agencyRoleId) model.agencyRoleId = +data.agencyRoleId;

            return AgencyJobActionSettingPermissionAgencyRole.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.agencyJobActionSettingId) model.agencyJobActionSettingId = +data.agencyJobActionSettingId;
            if (data.agencyRoleId) model.agencyRoleId = +data.agencyRoleId;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return AgencyJobActionSettingPermissionAgencyRole.destroy({ where, transaction });
        }
    }
    AgencyJobActionSettingPermissionAgencyRole.init(Attributes, {
        sequelize,
        modelName: 'AgencyJobActionSettingPermissionAgencyRole'
    });
    return AgencyJobActionSettingPermissionAgencyRole;
};

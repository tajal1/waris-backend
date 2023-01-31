'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    agencyId: DataTypes.INTEGER,
    roleId: DataTypes.INTEGER,
    isDisabled: DataTypes.BOOLEAN
};

module.exports = (sequelize: any, DataTypes: any) => {
    class AgencyRole extends Model {
        static associate(models: any) {
            AgencyRole.belongsTo(models.Agency, {
                as: 'agency'
            });
            AgencyRole.belongsTo(models.Role, {
                as: 'role'
            });
        }

        public static getModelById(id: number, include?: any) {
            return AgencyRole.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return AgencyRole.findOne(query);
        }

        public static getModelCollection(query: any) {
            return AgencyRole.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.roleId) model.roleId = +data.roleId;
            if ('isDisabled' in data) model.isDisabled = data.isDisabled;

            return AgencyRole.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.roleId) model.roleId = +data.roleId;
            if ('isDisabled' in data) model.isDisabled = data.isDisabled;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return AgencyRole.destroy({ where, transaction });
        }
    }
    AgencyRole.init(Attributes, {
        sequelize,
        modelName: 'AgencyRole'
    });
    return AgencyRole;
};

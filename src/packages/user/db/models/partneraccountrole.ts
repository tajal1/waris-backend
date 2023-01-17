'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    partnerAccountId: DataTypes.INTEGER,
    roleId: DataTypes.INTEGER
};

module.exports = (sequelize: any, DataTypes: any) => {
    class PartnerAccountRole extends Model {
        static associate(models: any) {
            PartnerAccountRole.belongsTo(models.PartnerAccount, {
                as: 'partnerAccount'
            });
            PartnerAccountRole.belongsTo(models.Role, {
                as: 'role'
            });
        }

        public static getModelById(id: number, include?: any) {
            return PartnerAccountRole.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return PartnerAccountRole.findOne(query);
        }

        public static getModelCollection(query: any) {
            return PartnerAccountRole.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.partnerAccountId) model.partnerAccountId = +data.partnerAccountId;
            if (data.roleId) model.roleId = +data.roleId;

            return PartnerAccountRole.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.partnerAccountId) model.partnerAccountId = +data.partnerAccountId;
            if (data.roleId) model.roleId = +data.roleId;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return PartnerAccountRole.destroy({ where, transaction });
        }
    }
    PartnerAccountRole.init(Attributes, {
        sequelize,
        modelName: 'PartnerAccountRole'
    });
    return PartnerAccountRole;
};

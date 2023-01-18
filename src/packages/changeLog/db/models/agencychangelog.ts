'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    agencyId: DataTypes.INTEGER,
    userId: DataTypes.INTEGER,
    group: DataTypes.ENUM('SYSTEM', 'AGENT', 'PARTNER'),
    actions: DataTypes.ENUM('CREATE', 'UPDATE', 'DELETE')
};

module.exports = (sequelize: any, DataTypes: any) => {
    class AgencyChangeLog extends Model {
        static associate(models: any) {
            AgencyChangeLog.hasMany(models.AgencyChangeLogDetail, {
                as: 'agencyChangeLogDetails',
                sourceKey: 'id',
                foreignKey: 'agencyChangeLogId'
            });
        }

        public static getModelById(id: number, include?: any) {
            return AgencyChangeLog.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return AgencyChangeLog.findOne(query);
        }

        public static getModelCollection(query: any) {
            return AgencyChangeLog.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.userId) model.userId = +data.userId;
            if (data.group) model.group = data.group;
            if (data.actions) model.actions = data.actions;

            return AgencyChangeLog.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.userId) model.userId = +data.userId;
            if (data.group) model.group = data.group;
            if (data.actions) model.actions = data.actions;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return AgencyChangeLog.destroy({ where, transaction });
        }
    }
    AgencyChangeLog.init(Attributes, {
        sequelize,
        modelName: 'AgencyChangeLog'
    });
    return AgencyChangeLog;
};

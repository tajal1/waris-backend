'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    agencyChangeLogId: DataTypes.INTEGER,
    service: DataTypes.STRING,
    model: DataTypes.STRING,
    modelId: DataTypes.INTEGER,
    logTimeStamp: DataTypes.DATE
};

module.exports = (sequelize: any, DataTypes: any) => {
    class AgencyChangeLogDetail extends Model {
        static associate(models: any) {
            AgencyChangeLogDetail.hasMany(models.AgencyChangeLogDetailAttribute, {
                as: 'agencyChangeLogDetailAttributes',
                sourceKey: 'id',
                foreignKey: 'agencyChangeLogDetailId'
            });
            AgencyChangeLogDetail.belongsTo(models.AgencyChangeLog, {
                as: 'agencyChangeLog'
            });
        }

        public static getModelById(id: number, include?: any) {
            return AgencyChangeLogDetail.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return AgencyChangeLogDetail.findOne(query);
        }

        public static getModelCollection(query: any) {
            return AgencyChangeLogDetail.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.agencyChangeLogId) model.agencyChangeLogId = +data.agencyChangeLogId;
            if (data.service) model.service = data.service;
            if (data.model) model.model = data.model;
            if (data.modelId) model.modelId = +data.modelId;
            if (data.logTimeStamp) model.logTimeStamp = data.logTimeStamp;

            return AgencyChangeLogDetail.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.agencyChangeLogId) model.agencyChangeLogId = +data.agencyChangeLogId;
            if (data.service) model.service = data.service;
            if (data.model) model.model = data.model;
            if (data.modelId) model.modelId = +data.modelId;
            if (data.logTimeStamp) model.logTimeStamp = data.logTimeStamp;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return AgencyChangeLogDetail.destroy({ where, transaction });
        }
    }
    AgencyChangeLogDetail.init(Attributes, {
        sequelize,
        modelName: 'AgencyChangeLogDetail'
    });
    return AgencyChangeLogDetail;
};

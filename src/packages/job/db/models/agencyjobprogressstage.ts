'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    agencyId: DataTypes.INTEGER,
    name: DataTypes.STRING,
    tag: DataTypes.STRING,
    isDefault: DataTypes.BOOLEAN,
    isDeletable: DataTypes.BOOLEAN
};

module.exports = (sequelize: any, DataTypes: any) => {
    class AgencyJobProgressStage extends Model {
        static associate(models: any) {
            AgencyJobProgressStage.hasMany(models.AgencyJobProgressStageState, {
                as: 'agencyJobProgressStageStates',
                sourceKey: 'id',
                foreignKey: 'agencyJobProgressStageId'
            });
        }

        public static getModelById(id: number, include?: any) {
            return AgencyJobProgressStage.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return AgencyJobProgressStage.findOne(query);
        }

        public static getModelCollection(query: any) {
            return AgencyJobProgressStage.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.name) model.name = data.name;
            if (data.tag) model.tag = data.tag;
            if ('isDefault' in data) model.isDefault = data.isDefault;
            if ('isDeletable' in data) model.isDeletable = data.isDeletable;

            return AgencyJobProgressStage.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.name) model.name = data.name;
            if (data.tag) model.tag = data.tag;
            if ('isDefault' in data) model.isDefault = data.isDefault;
            if ('isDeletable' in data) model.isDeletable = data.isDeletable;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return AgencyJobProgressStage.destroy({ where, transaction });
        }
    }
    AgencyJobProgressStage.init(Attributes, {
        sequelize,
        modelName: 'AgencyJobProgressStage'
    });
    return AgencyJobProgressStage;
};

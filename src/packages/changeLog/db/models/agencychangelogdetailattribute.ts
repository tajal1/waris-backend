'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    agencyChangeLogDetailId: DataTypes.INTEGER,
    attribute: DataTypes.STRING,
    oldData: DataTypes.STRING,
    newData: DataTypes.STRING
};

module.exports = (sequelize: any, DataTypes: any) => {
    class AgencyChangeLogDetailAttribute extends Model {
        static associate(models: any) {
            AgencyChangeLogDetailAttribute.belongsTo(models.AgencyChangeLogDetail, {
                as: 'agencyChangeLogDetail'
            });
        }

        public static getModelById(id: number, include?: any) {
            return AgencyChangeLogDetailAttribute.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return AgencyChangeLogDetailAttribute.findOne(query);
        }

        public static getModelCollection(query: any) {
            return AgencyChangeLogDetailAttribute.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.agencyChangeLogDetailId) model.agencyChangeLogDetailId = +data.agencyChangeLogDetailId;
            if (data.attribute) model.attribute = data.attribute;
            if (data.oldData) model.oldData = data.oldData;
            if (data.newData) model.newData = data.newData;

            return AgencyChangeLogDetailAttribute.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.agencyChangeLogDetailId) model.agencyChangeLogDetailId = +data.agencyChangeLogDetailId;
            if (data.attribute) model.attribute = data.attribute;
            if (data.oldData) model.oldData = data.oldData;
            if (data.newData) model.newData = data.newData;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return AgencyChangeLogDetailAttribute.destroy({ where, transaction });
        }
    }
    AgencyChangeLogDetailAttribute.init(Attributes, {
        sequelize,
        modelName: 'AgencyChangeLogDetailAttribute'
    });
    return AgencyChangeLogDetailAttribute;
};

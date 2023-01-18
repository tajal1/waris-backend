'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    name: DataTypes.STRING
};

module.exports = (sequelize: any, DataTypes: any) => {
    class EducationalDegree extends Model {
        static associate(models: any) {}

        public static getModelById(id: number, include?: any) {
            return EducationalDegree.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return EducationalDegree.findOne(query);
        }

        public static getModelCollection(query: any) {
            return EducationalDegree.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.name) model.name = data.name;

            return EducationalDegree.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.name) model.name = data.name;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return EducationalDegree.destroy({ where, transaction });
        }
    }
    EducationalDegree.init(Attributes, {
        sequelize,
        modelName: 'EducationalDegree'
    });
    return EducationalDegree;
};

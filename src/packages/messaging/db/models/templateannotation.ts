'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    placeholder: DataTypes.STRING,
    variable: DataTypes.STRING
};

module.exports = (sequelize: any, DataTypes: any) => {
    class TemplateAnnotation extends Model {
        static associate(models: any) {}

        public static getModelById(id: number, include?: any) {
            return TemplateAnnotation.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return TemplateAnnotation.findOne(query);
        }

        public static getModelCollection(query: any) {
            return TemplateAnnotation.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.placeholder) model.placeholder = data.placeholder;
            if (data.variable) model.variable = data.variable;

            return TemplateAnnotation.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.placeholder) model.placeholder = data.placeholder;
            if (data.variable) model.variable = data.variable;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return TemplateAnnotation.destroy({ where, transaction });
        }
    }
    TemplateAnnotation.init(Attributes, {
        sequelize,
        modelName: 'TemplateAnnotation'
    });
    return TemplateAnnotation;
};

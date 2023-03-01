'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    templeteId: DataTypes.INTEGER,
    templateAnotationId: DataTypes.INTEGER
};

module.exports = (sequelize: any, DataTypes: any) => {
    class TemplateAnnotation extends Model {
        static associate(models: any) {
            TemplateAnnotation.belongsTo(models.Template, {
                as: 'template'
            });
            TemplateAnnotation.belongsTo(models.Annotation, {
                as: 'annotation'
            });
        }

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
            if (data.templeteId) model.templeteId = +data.templeteId;
            if (data.templateAnotationId) model.templateAnotationId = +data.templateAnotationId;

            return TemplateAnnotation.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.templeteId) model.templeteId = +data.templeteId;
            if (data.templateAnotationId) model.templateAnotationId = +data.templateAnotationId;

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

'use strict'
import { Model, DataTypes, Transaction } from 'sequelize'

const Attributes = {
    placeholder: DataTypes.STRING,
    variable: DataTypes.STRING,
    partnerAccountAgencyId: DataTypes.INTEGER
}

module.exports = (sequelize: any, DataTypes: any) => {
    class Annotation extends Model {
        static associate(models: any) {
            Annotation.hasMany(models.TemplateAnnotation, {
                as: 'templateAnnotations',
                sourceKey: 'id',
                foreignKey: 'annotationId'
            })
        }

        public static getModelById(id: number, include?: any) {
            return Annotation.findByPk(id, { include })
        }

        public static getModel(query: any) {
            return Annotation.findOne(query)
        }

        public static getModelCollection(query: any) {
            return Annotation.findAndCountAll(query)
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {}
            if (data.placeholder) model.placeholder = data.placeholder
            if (data.variable) model.variable = data.variable
            if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId

            return Annotation.create(model, { transaction })
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.placeholder) model.placeholder = data.placeholder
            if (data.variable) model.variable = data.variable
            if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId

            return model.save({ transaction })
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return Annotation.destroy({ where, transaction })
        }
    }
    Annotation.init(Attributes, {
        sequelize,
        modelName: 'Annotation'
    })
    return Annotation
}

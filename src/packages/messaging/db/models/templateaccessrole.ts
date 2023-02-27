'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    templateId: DataTypes.INTEGER,
    roleId: DataTypes.INTEGER
};

module.exports = (sequelize: any, DataTypes: any) => {
    class TemplateAccessRole extends Model {
        static associate(models: any) {
            TemplateAccessRole.belongsTo(models.Template, {
                as: 'template'
            });
        }

        public static getModelById(id: number, include?: any) {
            return TemplateAccessRole.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return TemplateAccessRole.findOne(query);
        }

        public static getModelCollection(query: any) {
            return TemplateAccessRole.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.templateId) model.templateId = +data.templateId;
            if (data.roleId) model.roleId = +data.roleId;

            return TemplateAccessRole.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.templateId) model.templateId = +data.templateId;
            if (data.roleId) model.roleId = +data.roleId;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return TemplateAccessRole.destroy({ where, transaction });
        }
    }
    TemplateAccessRole.init(Attributes, {
        sequelize,
        modelName: 'TemplateAccessRole'
    });
    return TemplateAccessRole;
};

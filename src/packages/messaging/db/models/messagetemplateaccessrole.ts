'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    messageTemplateId: DataTypes.INTEGER,
    roleId: DataTypes.INTEGER
};

module.exports = (sequelize: any, DataTypes: any) => {
    class MessageTemplateAccessRole extends Model {
        static associate(models: any) {
            MessageTemplateAccessRole.belongsTo(models.MessageTemplate, {
                as: 'messageTemplate'
            });
        }

        public static getModelById(id: number, include?: any) {
            return MessageTemplateAccessRole.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return MessageTemplateAccessRole.findOne(query);
        }

        public static getModelCollection(query: any) {
            return MessageTemplateAccessRole.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.messageTemplateId) model.messageTemplateId = +data.messageTemplateId;
            if (data.roleId) model.roleId = +data.roleId;

            return MessageTemplateAccessRole.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.messageTemplateId) model.messageTemplateId = +data.messageTemplateId;
            if (data.roleId) model.roleId = +data.roleId;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return MessageTemplateAccessRole.destroy({ where, transaction });
        }
    }
    MessageTemplateAccessRole.init(Attributes, {
        sequelize,
        modelName: 'MessageTemplateAccessRole'
    });
    return MessageTemplateAccessRole;
};

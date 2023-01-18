'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    threadMessageId: DataTypes.INTEGER,
    attachmentName: DataTypes.STRING,
    attachmentURL: DataTypes.TEXT,
    isDeleted: DataTypes.BOOLEAN
};

module.exports = (sequelize: any, DataTypes: any) => {
    class ThreadMessageAttachment extends Model {
        static associate(models: any) {
            ThreadMessageAttachment.belongsTo(models.ThreadMessage, {
                as: 'threadMessage'
            });
        }

        public static getModelById(id: number, include?: any) {
            return ThreadMessageAttachment.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return ThreadMessageAttachment.findOne(query);
        }

        public static getModelCollection(query: any) {
            return ThreadMessageAttachment.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.threadMessageId) model.threadMessageId = +data.threadMessageId;
            if (data.attachmentName) model.attachmentName = data.attachmentName;
            if (data.attachmentURL) model.attachmentURL = data.attachmentURL;
            if ('isDeleted' in data) model.isDeleted = data.isDeleted;

            return ThreadMessageAttachment.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.threadMessageId) model.threadMessageId = +data.threadMessageId;
            if (data.attachmentName) model.attachmentName = data.attachmentName;
            if (data.attachmentURL) model.attachmentURL = data.attachmentURL;
            if ('isDeleted' in data) model.isDeleted = data.isDeleted;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return ThreadMessageAttachment.destroy({ where, transaction });
        }
    }
    ThreadMessageAttachment.init(Attributes, {
        sequelize,
        modelName: 'ThreadMessageAttachment'
    });
    return ThreadMessageAttachment;
};

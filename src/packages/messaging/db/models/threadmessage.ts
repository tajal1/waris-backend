'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    threadId: DataTypes.INTEGER,
    senderId: DataTypes.INTEGER,
    senderGroup: DataTypes.ENUM('system', 'agent', 'partner'),
    message: DataTypes.TEXT
};

module.exports = (sequelize: any, DataTypes: any) => {
    class ThreadMessage extends Model {
        static associate(models: any) {
            ThreadMessage.hasMany(models.ThreadMessageAttachment, {
                as: 'threadMessageAttachments',
                sourceKey: 'id',
                foreignKey: 'threadMessageId'
            });
            ThreadMessage.hasMany(models.ThreadMessageReadStatus, {
                as: 'threadMessageReadStatuses',
                sourceKey: 'id',
                foreignKey: 'threadMessageId'
            });
            ThreadMessage.hasMany(models.ThreadMessageNotification, {
                as: 'threadMessageNotifications',
                sourceKey: 'id',
                foreignKey: 'threadMessageId'
            });
            ThreadMessage.belongsTo(models.Thread, {
                as: 'thread'
            });
        }

        public static getModelById(id: number, include?: any) {
            return ThreadMessage.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return ThreadMessage.findOne(query);
        }

        public static getModelCollection(query: any) {
            return ThreadMessage.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.threadId) model.threadId = +data.threadId;
            if (data.senderId) model.senderId = +data.senderId;
            if (data.senderGroup) model.senderGroup = data.senderGroup;
            if (data.message) model.message = data.message;

            return ThreadMessage.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.threadId) model.threadId = +data.threadId;
            if (data.senderId) model.senderId = +data.senderId;
            if (data.senderGroup) model.senderGroup = data.senderGroup;
            if (data.message) model.message = data.message;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return ThreadMessage.destroy({ where, transaction });
        }
    }
    ThreadMessage.init(Attributes, {
        sequelize,
        modelName: 'ThreadMessage'
    });
    return ThreadMessage;
};

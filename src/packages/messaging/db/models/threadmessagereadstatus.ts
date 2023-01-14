'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    threadMessageId: DataTypes.INTEGER,
    userId: DataTypes.INTEGER,
    group: DataTypes.ENUM('SYSTEM', 'AGENT', 'PARTNER'),
    isRead: DataTypes.BOOLEAN
};

module.exports = (sequelize: any, DataTypes: any) => {
    class ThreadMessageReadStatus extends Model {
        static associate(models: any) {
            ThreadMessageReadStatus.belongsTo(models.ThreadMessage, {
                as: 'threadMessage'
            });
        }

        public static getModelById(id: number, include?: any) {
            return ThreadMessageReadStatus.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return ThreadMessageReadStatus.findOne(query);
        }

        public static getModelCollection(query: any) {
            return ThreadMessageReadStatus.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.threadMessageId) model.threadMessageId = +data.threadMessageId;
            if (data.userId) model.userId = +data.userId;
            if (data.group) model.group = data.group;
            if ('isRead' in data) model.isRead = data.isRead;

            return ThreadMessageReadStatus.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.threadMessageId) model.threadMessageId = +data.threadMessageId;
            if (data.userId) model.userId = +data.userId;
            if (data.group) model.group = data.group;
            if ('isRead' in data) model.isRead = data.isRead;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return ThreadMessageReadStatus.destroy({ where, transaction });
        }
    }
    ThreadMessageReadStatus.init(Attributes, {
        sequelize,
        modelName: 'ThreadMessageReadStatus'
    });
    return ThreadMessageReadStatus;
};

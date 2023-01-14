'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    threadId: DataTypes.INTEGER,
    userId: DataTypes.INTEGER,
    senderGroup: DataTypes.ENUM('SYSTEM', 'AGENT', 'PARTNER'),
    message: DataTypes.TEXT
};

module.exports = (sequelize: any, DataTypes: any) => {
    class ThreadDraft extends Model {
        static associate(models: any) {
            ThreadDraft.hasMany(models.ThreadDraftAttachment, {
                as: 'threadDraftAttachments',
                sourceKey: 'id',
                foreignKey: 'threadDraftId'
            });
            ThreadDraft.belongsTo(models.Thread, {
                as: 'thread'
            });
        }

        public static getModelById(id: number, include?: any) {
            return ThreadDraft.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return ThreadDraft.findOne(query);
        }

        public static getModelCollection(query: any) {
            return ThreadDraft.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.threadId) model.threadId = +data.threadId;
            if (data.userId) model.userId = +data.userId;
            if (data.senderGroup) model.senderGroup = data.senderGroup;
            if (data.message) model.message = data.message;

            return ThreadDraft.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.threadId) model.threadId = +data.threadId;
            if (data.userId) model.userId = +data.userId;
            if (data.senderGroup) model.senderGroup = data.senderGroup;
            if (data.message) model.message = data.message;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return ThreadDraft.destroy({ where, transaction });
        }
    }
    ThreadDraft.init(Attributes, {
        sequelize,
        modelName: 'ThreadDraft'
    });
    return ThreadDraft;
};

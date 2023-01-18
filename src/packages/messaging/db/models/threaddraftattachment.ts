'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    threadDraftId: DataTypes.INTEGER,
    attachmentName: DataTypes.STRING,
    attachmentURL: DataTypes.TEXT,
    isDeleted: DataTypes.BOOLEAN
};

module.exports = (sequelize: any, DataTypes: any) => {
    class ThreadDraftAttachment extends Model {
        static associate(models: any) {
            ThreadDraftAttachment.belongsTo(models.ThreadDraft, {
                as: 'threadDraft'
            });
        }

        public static getModelById(id: number, include?: any) {
            return ThreadDraftAttachment.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return ThreadDraftAttachment.findOne(query);
        }

        public static getModelCollection(query: any) {
            return ThreadDraftAttachment.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.threadDraftId) model.threadDraftId = +data.threadDraftId;
            if (data.attachmentName) model.attachmentName = data.attachmentName;
            if (data.attachmentURL) model.attachmentURL = data.attachmentURL;
            if ('isDeleted' in data) model.isDeleted = data.isDeleted;

            return ThreadDraftAttachment.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.threadDraftId) model.threadDraftId = +data.threadDraftId;
            if (data.attachmentName) model.attachmentName = data.attachmentName;
            if (data.attachmentURL) model.attachmentURL = data.attachmentURL;
            if ('isDeleted' in data) model.isDeleted = data.isDeleted;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return ThreadDraftAttachment.destroy({ where, transaction });
        }
    }
    ThreadDraftAttachment.init(Attributes, {
        sequelize,
        modelName: 'ThreadDraftAttachment'
    });
    return ThreadDraftAttachment;
};

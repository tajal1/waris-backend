'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class ThreadDraftAttachment extends Model {
        static associate(models) {
            ThreadDraftAttachment.belongsTo(models.ThreadDraft, { as: 'threadDraft' });
        }
    }
    ThreadDraftAttachment.init(
        {
            threadDraftId: DataTypes.INTEGER,
            attachmentName: DataTypes.STRING,
            attachmentURL: DataTypes.STRING,
            isDeleted: DataTypes.BOOLEAN
        },
        {
            sequelize,
            modelName: 'ThreadDraftAttachment'
        }
    );
    ThreadDraftAttachment.getThreadDraftAttachmentById = (id, include = null) => {
        return ThreadDraftAttachment.findByPk(id, { include });
    };
    ThreadDraftAttachment.getThreadDraftAttachment = (query) => {
        return ThreadDraftAttachment.findOne(query);
    };
    ThreadDraftAttachment.getThreadDraftAttachments = (query) => {
        return ThreadDraftAttachment.findAndCountAll(query);
    };
    ThreadDraftAttachment.createThreadDraftAttachment = (data) => {
        const model = {};
        if (data.threadDraftId) model.threadDraftId = +data.threadDraftId;
        if (data.attachmentName) model.attachmentName = data.attachmentName;
        if (data.attachmentURL) model.attachmentURL = data.attachmentURL;
        if (data.isDeleted) model.isDeleted = data.isDeleted;

        return ThreadDraftAttachment.create(model);
    };
    ThreadDraftAttachment.updateThreadDraftAttachment = (model, data) => {
        if (data.threadDraftId) model.threadDraftId = +data.threadDraftId;
        if (data.attachmentName) model.attachmentName = data.attachmentName;
        if (data.attachmentURL) model.attachmentURL = data.attachmentURL;
        if (data.isDeleted) model.isDeleted = data.isDeleted;

        return model.save();
    };
    ThreadDraftAttachment.deleteThreadDraftAttachment = (where) => {
        return ThreadDraftAttachment.destroy({ where });
    };
    return ThreadDraftAttachment;
};

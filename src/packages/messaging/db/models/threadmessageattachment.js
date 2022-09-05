'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class ThreadMessageAttachment extends Model {
        static associate(models) {
            ThreadMessageAttachment.belongsTo(models.ThreadMessage, { as: 'threadMessage' });
        }
    }
    ThreadMessageAttachment.init(
        {
            threadMessageId: DataTypes.INTEGER,
            attachmentURL: DataTypes.STRING,
            isDeleted: DataTypes.BOOLEAN
        },
        {
            sequelize,
            modelName: 'ThreadMessageAttachment'
        }
    );
    ThreadMessageAttachment.getThreadMessageAttachmentById = (id, include = null) => {
        return ThreadMessageAttachment.findByPk(id, { include });
    };
    ThreadMessageAttachment.getThreadMessageAttachment = (query) => {
        return ThreadMessageAttachment.findOne(query);
    };
    ThreadMessageAttachment.getThreadMessageAttachments = (query) => {
        return ThreadMessageAttachment.findAndCountAll(query);
    };
    ThreadMessageAttachment.createThreadMessageAttachment = (data) => {
        const model = {};
        if (data.threadMessageId) model.threadMessageId = +data.threadMessageId;
        if (data.attachmentURL) model.attachmentURL = data.attachmentURL;
        if (data.isDeleted) model.isDeleted = data.isDeleted;

        return ThreadMessageAttachment.create(model);
    };
    ThreadMessageAttachment.updateThreadMessageAttachment = (model, data) => {
        if (data.threadMessageId) model.threadMessageId = +data.threadMessageId;
        if (data.attachmentURL) model.attachmentURL = data.attachmentURL;
        if (data.isDeleted) model.isDeleted = data.isDeleted;

        return model.save();
    };
    ThreadMessageAttachment.deleteThreadMessageAttachment = (where) => {
        return ThreadMessageAttachment.destroy({ where });
    };
    return ThreadMessageAttachment;
};

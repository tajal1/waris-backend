'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class ThreadMessage extends Model {
        static associate(models) {
            ThreadMessage.hasMany(models.ThreadMessageAttachment, {
                as: 'threadMessageAttachments',
                sourceKey: 'id'
            });
            ThreadMessage.belongsTo(models.Thread, { as: 'thread' });
            ThreadMessage.hasMany(models.ThreadMessageNotification, {
                as: 'threadMessageNotifications',
                sourceKey: 'id'
            });
            ThreadMessage.hasMany(models.ThreadMessageReadStatus, {
                as: 'threadMessageReadStatuses',
                sourceKey: 'id'
            });
        }
    }
    ThreadMessage.init(
        {
            threadId: DataTypes.INTEGER,
            senderId: DataTypes.INTEGER,
            senderGroup: DataTypes.STRING,
            message: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'ThreadMessage'
        }
    );
    ThreadMessage.getThreadMessageById = (id, include = null) => {
        return ThreadMessage.findByPk(id, { include });
    };
    ThreadMessage.getThreadMessage = (query) => {
        return ThreadMessage.findOne(query);
    };
    ThreadMessage.getThreadMessages = (query) => {
        return ThreadMessage.findAndCountAll(query);
    };
    ThreadMessage.createThreadMessage = (data) => {
        const model = {};
        if (data.threadId) model.threadId = +data.threadId;
        if (data.senderId) model.senderId = +data.senderId;
        if (data.senderGroup) model.senderGroup = data.senderGroup;
        if (data.message) model.message = data.message;

        return ThreadMessage.create(model);
    };
    ThreadMessage.updateThreadMessage = (model, data) => {
        if (data.threadId) model.threadId = +data.threadId;
        if (data.senderId) model.senderId = +data.senderId;
        if (data.senderGroup) model.senderGroup = data.senderGroup;
        if (data.message) model.message = data.message;

        return model.save();
    };
    ThreadMessage.deleteThreadMessage = (where) => {
        return ThreadMessage.destroy({ where });
    };
    return ThreadMessage;
};

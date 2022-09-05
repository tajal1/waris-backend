'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class ThreadDraft extends Model {
        static associate(models) {
            ThreadDraft.hasMany(models.ThreadDraftAttachment, { as: 'threadDraftAttachments', sourceKey: 'id' });
            ThreadDraft.belongsTo(models.Thread, { as: 'thread' });
        }
    }
    ThreadDraft.init(
        {
            threadId: DataTypes.INTEGER,
            userId: DataTypes.INTEGER,
            senderGroup: DataTypes.STRING,
            threadMessages: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'ThreadDraft'
        }
    );
    ThreadDraft.getThreadDraftById = (id, include = null) => {
        return ThreadDraft.findByPk(id, { include });
    };
    ThreadDraft.getThreadDraft = (query) => {
        return ThreadDraft.findOne(query);
    };
    ThreadDraft.getThreadDrafts = (query) => {
        return ThreadDraft.findAndCountAll(query);
    };
    ThreadDraft.createThreadDraft = (data) => {
        const model = {};
        if (data.threadId) model.threadId = +data.threadId;
        if (data.userId) model.userId = +data.userId;
        if (data.senderGroup) model.senderGroup = data.senderGroup;
        if (data.threadMessages) model.threadMessages = data.threadMessages;

        return ThreadDraft.create(model);
    };
    ThreadDraft.updateThreadDraft = (model, data) => {
        if (data.threadId) model.threadId = +data.threadId;
        if (data.userId) model.userId = +data.userId;
        if (data.senderGroup) model.senderGroup = data.senderGroup;
        if (data.threadMessages) model.threadMessages = data.threadMessages;

        return model.save();
    };
    ThreadDraft.deleteThreadDraft = (where) => {
        return ThreadDraft.destroy({ where });
    };
    return ThreadDraft;
};

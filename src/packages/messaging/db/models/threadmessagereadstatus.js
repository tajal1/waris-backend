'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class ThreadMessageReadStatus extends Model {
        static associate(models) {
            ThreadMessageReadStatus.belongsTo(models.ThreadMessage, { as: 'threadMessages' });
        }
    }
    ThreadMessageReadStatus.init(
        {
            threadMessageId: DataTypes.INTEGER,
            userId: DataTypes.INTEGER,
            group: DataTypes.STRING,
            isRead: DataTypes.BOOLEAN
        },
        {
            sequelize,
            modelName: 'ThreadMessageReadStatus'
        }
    );
    ThreadMessageReadStatus.getThreadMessageReadStatusById = (id, include = null) => {
        return ThreadMessageReadStatus.findByPk(id, { include });
    };
    ThreadMessageReadStatus.getThreadMessageReadStatus = (query) => {
        return ThreadMessageReadStatus.findOne(query);
    };
    ThreadMessageReadStatus.getThreadMessageReadStatuses = (query) => {
        return ThreadMessageReadStatus.findAndCountAll(query);
    };
    ThreadMessageReadStatus.createThreadMessageReadStatus = (data) => {
        const model = {};
        if (data.threadMessageId) model.threadMessageId = +data.threadMessageId;
        if (data.userId) model.userId = +data.userId;
        if (data.group) model.group = data.group;
        if (data.isRead) model.isRead = data.isRead;

        return ThreadMessageReadStatus.create(model);
    };
    ThreadMessageReadStatus.updateThreadMessageReadStatus = (model, data) => {
        if (data.threadMessageId) model.threadMessageId = +data.threadMessageId;
        if (data.userId) model.userId = +data.userId;
        if (data.group) model.group = data.group;
        if (data.isRead) model.isRead = data.isRead;

        return model.save();
    };
    ThreadMessageReadStatus.deleteThreadMessageReadStatus = (where) => {
        return ThreadMessageReadStatus.destroy({ where });
    };
    return ThreadMessageReadStatus;
};

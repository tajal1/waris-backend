'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class ThreadMessageNotification extends Model {
        static associate(models) {
            ThreadMessageNotification.belongsTo(models.ThreadMessage, { as: 'threadMessage' });
        }
    }
    ThreadMessageNotification.init(
        {
            threadMessageId: DataTypes.INTEGER,
            agentAccountAgencyId: DataTypes.INTEGER
        },
        {
            sequelize,
            modelName: 'ThreadMessageNotification'
        }
    );
    ThreadMessageNotification.getThreadMessageNotificationById = (id, include = null) => {
        return ThreadMessageNotification.findByPk(id, { include });
    };
    ThreadMessageNotification.getThreadMessageNotification = (query) => {
        return ThreadMessageNotification.findOne(query);
    };
    ThreadMessageNotification.getThreadMessageNotifications = (query) => {
        return ThreadMessageNotification.findAndCountAll(query);
    };
    ThreadMessageNotification.createThreadMessageNotification = (data) => {
        const model = {};
        if (data.threadMessageId) model.threadMessageId = +data.threadMessageId;
        if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;

        return ThreadMessageNotification.create(model);
    };
    ThreadMessageNotification.updateThreadMessageNotification = (model, data) => {
        if (data.threadMessageId) model.threadMessageId = +data.threadMessageId;
        if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;

        return model.save();
    };
    ThreadMessageNotification.deleteThreadMessageNotification = (where) => {
        return ThreadMessageNotification.destroy({ where });
    };
    return ThreadMessageNotification;
};

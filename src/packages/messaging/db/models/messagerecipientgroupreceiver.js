'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class MessageRecipientGroupReceiver extends Model {
        static associate(models) {
            MessageRecipientGroupReceiver.belongsTo(models.MessageRecipientGroup, {
                as: 'messageRecipientGroup'
            });
        }
    }
    MessageRecipientGroupReceiver.init(
        {
            messageRecipientGroupId: DataTypes.INTEGER,
            agentAccountAgencyId: DataTypes.INTEGER
        },
        {
            sequelize,
            modelName: 'MessageRecipientGroupReceiver'
        }
    );
    MessageRecipientGroupReceiver.getMessageRecipientGroupReceiverById = (id, include = null) => {
        return MessageRecipientGroupReceiver.findByPk(id, { include });
    };
    MessageRecipientGroupReceiver.getMessageRecipientGroupReceiver = (query) => {
        return MessageRecipientGroupReceiver.findOne(query);
    };
    MessageRecipientGroupReceiver.getMessageRecipientGroupReceivers = (query) => {
        return MessageRecipientGroupReceiver.findAndCountAll(query);
    };
    MessageRecipientGroupReceiver.createMessageRecipientGroupReceiver = (data) => {
        const model = {};
        if (data.messageRecipientGroupId) model.messageRecipientGroupId = +data.messageRecipientGroupId;
        if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;

        return MessageRecipientGroupReceiver.create(model);
    };
    MessageRecipientGroupReceiver.updateMessageRecipientGroupReceiver = (model, data) => {
        if (data.messageRecipientGroupId) model.messageRecipientGroupId = +data.messageRecipientGroupId;
        if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;

        return model.save();
    };
    MessageRecipientGroupReceiver.deleteMessageRecipientGroupReceiver = (where) => {
        return MessageRecipientGroupReceiver.destroy({ where });
    };
    return MessageRecipientGroupReceiver;
};

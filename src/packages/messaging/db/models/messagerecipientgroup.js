'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class MessageRecipientGroup extends Model {
        static associate(models) {
            MessageRecipientGroup.hasMany(models.MessageRecipientGroupReceiver, {
                as: 'messageRecipientGroupReceivers',
                sourceKey: 'id'
            });
        }
    }
    MessageRecipientGroup.init(
        {
            agencyId: DataTypes.INTEGER,
            name: DataTypes.STRING,
            displayGroupId: DataTypes.INTEGER,
            status: DataTypes.STRING,
            isDefault: DataTypes.BOOLEAN
        },
        {
            sequelize,
            modelName: 'MessageRecipientGroup'
        }
    );
    MessageRecipientGroup.getMessageRecipientGroupById = (id, include = null) => {
        return MessageRecipientGroup.findByPk(id, { include });
    };
    MessageRecipientGroup.getMessageRecipientGroup = (query) => {
        return MessageRecipientGroup.findOne(query);
    };
    MessageRecipientGroup.getMessageRecipientGroups = (query) => {
        return MessageRecipientGroup.findAndCountAll(query);
    };
    MessageRecipientGroup.createMessageRecipientGroup = (data) => {
        const model = {};
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.name) model.name = data.name;
        if (data.displayGroupId) model.displayGroupId = +data.displayGroupId;
        if (data.status) model.status = data.status;
        if (data.isDefault) model.isDefault = data.isDefault;

        return MessageRecipientGroup.create(model);
    };
    MessageRecipientGroup.updateMessageRecipientGroup = (model, data) => {
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.name) model.name = data.name;
        if (data.displayGroupId) model.displayGroupId = +data.displayGroupId;
        if (data.status) model.status = data.status;
        if (data.isDefault) model.isDefault = data.isDefault;

        return model.save();
    };
    MessageRecipientGroup.deleteMessageRecipientGroup = (where) => {
        return MessageRecipientGroup.destroy({ where });
    };
    return MessageRecipientGroup;
};

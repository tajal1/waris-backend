'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class MessageTemplateAccessRole extends Model {
        static associate(models) {
            MessageTemplateAccessRole.belongsTo(models.MessageTemplate, { as: 'messageTemplate' });
        }
    }
    MessageTemplateAccessRole.init(
        {
            messageTemplateId: DataTypes.INTEGER,
            roleId: DataTypes.INTEGER
        },
        {
            sequelize,
            modelName: 'MessageTemplateAccessRole'
        }
    );
    MessageTemplateAccessRole.getMessageTemplateAccessRoleById = (id, include = null) => {
        return MessageTemplateAccessRole.findByPk(id, { include });
    };
    MessageTemplateAccessRole.getMessageTemplateAccessRole = (query) => {
        return MessageTemplateAccessRole.findOne(query);
    };
    MessageTemplateAccessRole.getMessageTemplateAccessRoles = (query) => {
        return MessageTemplateAccessRole.findAndCountAll(query);
    };
    MessageTemplateAccessRole.createMessageTemplateAccessRole = (data) => {
        const model = {};
        if (data.messageTemplateId) model.messageTemplateId = +data.messageTemplateId;
        if (data.roleId) model.roleId = +data.roleId;

        return MessageTemplateAccessRole.create(model);
    };
    MessageTemplateAccessRole.updateMessageTemplateAccessRole = (model, data) => {
        if (data.messageTemplateId) model.messageTemplateId = +data.messageTemplateId;
        if (data.roleId) model.roleId = +data.roleId;

        return model.save();
    };
    MessageTemplateAccessRole.deleteMessageTemplateAccessRole = (where) => {
        return MessageTemplateAccessRole.destroy({ where });
    };
    return MessageTemplateAccessRole;
};

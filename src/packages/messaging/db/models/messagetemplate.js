'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class MessageTemplate extends Model {
        static associate(models) {
            MessageTemplate.hasMany(models.MessageTemplateAccessRole, {
                as: 'messageTemplateAccessRoles',
                sourceKey: 'id'
            });
        }
    }
    MessageTemplate.init(
        {
            agencyId: DataTypes.INTEGER,
            name: DataTypes.STRING,
            tag: DataTypes.STRING,
            isDefault: DataTypes.BOOLEAN,
            status: DataTypes.STRING,
            msgTitle: DataTypes.STRING,
            msgBody: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'MessageTemplate'
        }
    );
    MessageTemplate.getMessageTemplateById = (id, include = null) => {
        return MessageTemplate.findByPk(id, { include });
    };
    MessageTemplate.getMessageTemplate = (query) => {
        return MessageTemplate.findOne(query);
    };
    MessageTemplate.getMessageTemplates = (query) => {
        return MessageTemplate.findAndCountAll(query);
    };
    MessageTemplate.createMessageTemplate = (data) => {
        const model = {};
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.name) model.name = data.name;
        if (data.tag) model.tag = data.tag;
        if (data.isDefault) model.isDefault = data.isDefault;
        if (data.status) model.status = data.status;
        if (data.msgTitle) model.msgTitle = data.msgTitle;
        if (data.msgBody) model.msgBody = data.msgBody;

        return MessageTemplate.create(model);
    };
    MessageTemplate.updateMessageTemplate = (model, data) => {
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.name) model.name = data.name;
        if (data.tag) model.tag = data.tag;
        if (data.isDefault) model.isDefault = data.isDefault;
        if (data.status) model.status = data.status;
        if (data.msgTitle) model.msgTitle = data.msgTitle;
        if (data.msgBody) model.msgBody = data.msgBody;

        return model.save();
    };
    MessageTemplate.deleteMessageTemplate = (where) => {
        return MessageTemplate.destroy({ where });
    };
    return MessageTemplate;
};

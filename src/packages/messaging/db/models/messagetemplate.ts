'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    agencyId: DataTypes.INTEGER,
    name: DataTypes.STRING,
    tag: DataTypes.STRING,
    isDefault: DataTypes.BOOLEAN,
    status: DataTypes.ENUM('ACTIVE', 'INACTIVE'),
    msgTitle: DataTypes.TEXT,
    msgBody: DataTypes.TEXT,
    createdAt: DataTypes.DATE,
    authorAgentAccountAgencyId: DataTypes.INTEGER,
    updatedAt: DataTypes.DATE,
    lastUpdateAgentAccountAgencyId: DataTypes.INTEGER
};

module.exports = (sequelize: any, DataTypes: any) => {
    class MessageTemplate extends Model {
        static associate(models: any) {
            MessageTemplate.hasMany(models.MessageTemplateAccessRole, {
                as: 'messageTemplateAccessRoles',
                sourceKey: 'id',
                foreignKey: 'messageTemplateId'
            });
        }

        public static getModelById(id: number, include?: any) {
            return MessageTemplate.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return MessageTemplate.findOne(query);
        }

        public static getModelCollection(query: any) {
            return MessageTemplate.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.name) model.name = data.name;
            if (data.tag) model.tag = data.tag;
            if ('isDefault' in data) model.isDefault = data.isDefault;
            if (data.status) model.status = data.status;
            if (data.msgTitle) model.msgTitle = data.msgTitle;
            if (data.msgBody) model.msgBody = data.msgBody;
            if (data.createdAt) model.createdAt = data.createdAt;
            if (data.authorAgentAccountAgencyId) model.authorAgentAccountAgencyId = +data.authorAgentAccountAgencyId;
            if (data.updatedAt) model.updatedAt = data.updatedAt;
            if (data.lastUpdateAgentAccountAgencyId)
                model.lastUpdateAgentAccountAgencyId = +data.lastUpdateAgentAccountAgencyId;

            return MessageTemplate.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.name) model.name = data.name;
            if (data.tag) model.tag = data.tag;
            if ('isDefault' in data) model.isDefault = data.isDefault;
            if (data.status) model.status = data.status;
            if (data.msgTitle) model.msgTitle = data.msgTitle;
            if (data.msgBody) model.msgBody = data.msgBody;
            if (data.createdAt) model.createdAt = data.createdAt;
            if (data.authorAgentAccountAgencyId) model.authorAgentAccountAgencyId = +data.authorAgentAccountAgencyId;
            if (data.updatedAt) model.updatedAt = data.updatedAt;
            if (data.lastUpdateAgentAccountAgencyId)
                model.lastUpdateAgentAccountAgencyId = +data.lastUpdateAgentAccountAgencyId;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return MessageTemplate.destroy({ where, transaction });
        }
    }
    MessageTemplate.init(Attributes, {
        sequelize,
        modelName: 'MessageTemplate'
    });
    return MessageTemplate;
};

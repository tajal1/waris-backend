'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    agencyId: DataTypes.INTEGER,
    name: DataTypes.STRING,
    ownerId: DataTypes.INTEGER,
    group: DataTypes.ENUM('system', 'agent', 'partner'),
    messageRecipientGroupId: DataTypes.INTEGER,
    filterTag: DataTypes.STRING
};

module.exports = (sequelize: any, DataTypes: any) => {
    class Thread extends Model {
        static associate(models: any) {
            Thread.hasMany(models.ThreadMessage, {
                as: 'threadMessages',
                sourceKey: 'id',
                foreignKey: 'threadId'
            });
            Thread.hasMany(models.ThreadUser, {
                as: 'threadUsers',
                sourceKey: 'id',
                foreignKey: 'threadId'
            });
            Thread.hasMany(models.ThreadDraft, {
                as: 'threadDrafts',
                sourceKey: 'id',
                foreignKey: 'threadId'
            });
        }

        public static getModelById(id: number, include?: any) {
            return Thread.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return Thread.findOne(query);
        }

        public static getModelCollection(query: any) {
            return Thread.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.name) model.name = data.name;
            if (data.ownerId) model.ownerId = +data.ownerId;
            if (data.group) model.group = data.group;
            if (data.messageRecipientGroupId) model.messageRecipientGroupId = +data.messageRecipientGroupId;
            if (data.filterTag) model.filterTag = data.filterTag;

            return Thread.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.name) model.name = data.name;
            if (data.ownerId) model.ownerId = +data.ownerId;
            if (data.group) model.group = data.group;
            if (data.messageRecipientGroupId) model.messageRecipientGroupId = +data.messageRecipientGroupId;
            if (data.filterTag) model.filterTag = data.filterTag;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return Thread.destroy({ where, transaction });
        }
    }
    Thread.init(Attributes, {
        sequelize,
        modelName: 'Thread'
    });
    return Thread;
};

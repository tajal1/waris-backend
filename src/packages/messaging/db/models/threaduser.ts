'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    threadId: DataTypes.INTEGER,
    userId: DataTypes.INTEGER,
    group: DataTypes.ENUM('system', 'agent', 'partner'),
    actions: DataTypes.ENUM('read', 'write')
};

module.exports = (sequelize: any, DataTypes: any) => {
    class ThreadUser extends Model {
        static associate(models: any) {
            ThreadUser.belongsTo(models.Thread, {
                as: 'thread'
            });
        }

        public static getModelById(id: number, include?: any) {
            return ThreadUser.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return ThreadUser.findOne(query);
        }

        public static getModelCollection(query: any) {
            return ThreadUser.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.threadId) model.threadId = +data.threadId;
            if (data.userId) model.userId = +data.userId;
            if (data.group) model.group = data.group;
            if (data.actions) model.actions = data.actions;

            return ThreadUser.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.threadId) model.threadId = +data.threadId;
            if (data.userId) model.userId = +data.userId;
            if (data.group) model.group = data.group;
            if (data.actions) model.actions = data.actions;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return ThreadUser.destroy({ where, transaction });
        }
    }
    ThreadUser.init(Attributes, {
        sequelize,
        modelName: 'ThreadUser'
    });
    return ThreadUser;
};

'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    threadMessageId: DataTypes.INTEGER,
    agentAccountAgencyId: DataTypes.INTEGER
};

module.exports = (sequelize: any, DataTypes: any) => {
    class ThreadMessageNotification extends Model {
        static associate(models: any) {
            ThreadMessageNotification.belongsTo(models.ThreadMessage, {
                as: 'threadMessage'
            });
        }

        public static getModelById(id: number, include?: any) {
            return ThreadMessageNotification.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return ThreadMessageNotification.findOne(query);
        }

        public static getModelCollection(query: any) {
            return ThreadMessageNotification.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.threadMessageId) model.threadMessageId = +data.threadMessageId;
            if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;

            return ThreadMessageNotification.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.threadMessageId) model.threadMessageId = +data.threadMessageId;
            if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return ThreadMessageNotification.destroy({ where, transaction });
        }
    }
    ThreadMessageNotification.init(Attributes, {
        sequelize,
        modelName: 'ThreadMessageNotification'
    });
    return ThreadMessageNotification;
};

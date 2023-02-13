'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    agencyId: DataTypes.INTEGER,
    name: DataTypes.STRING,
    accessGroups: DataTypes.ENUM('system', 'agent', 'partner'),
    receiverAgentAccountAgencyIds: DataTypes.JSON,
    status: DataTypes.ENUM('active', 'inactive'),
    isDefault: DataTypes.BOOLEAN
};

module.exports = (sequelize: any, DataTypes: any) => {
    class MessageRecipientGroup extends Model {
        static associate(models: any) {}

        public static getModelById(id: number, include?: any) {
            return MessageRecipientGroup.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return MessageRecipientGroup.findOne(query);
        }

        public static getModelCollection(query: any) {
            return MessageRecipientGroup.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.name) model.name = data.name;
            if (data.accessGroups) model.accessGroups = data.accessGroups;
            if (data.receiverAgentAccountAgencyIds)
                model.receiverAgentAccountAgencyIds = data.receiverAgentAccountAgencyIds;
            if (data.status) model.status = data.status;
            if ('isDefault' in data) model.isDefault = data.isDefault;

            return MessageRecipientGroup.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.name) model.name = data.name;
            if (data.accessGroups) model.accessGroups = data.accessGroups;
            if (data.receiverAgentAccountAgencyIds)
                model.receiverAgentAccountAgencyIds = data.receiverAgentAccountAgencyIds;
            if (data.status) model.status = data.status;
            if ('isDefault' in data) model.isDefault = data.isDefault;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return MessageRecipientGroup.destroy({ where, transaction });
        }
    }
    MessageRecipientGroup.init(Attributes, {
        sequelize,
        modelName: 'MessageRecipientGroup'
    });
    return MessageRecipientGroup;
};

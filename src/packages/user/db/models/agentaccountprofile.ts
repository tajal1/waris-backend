'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    agentAccountId: DataTypes.INTEGER,
    name: DataTypes.STRING,
    profileImageURL: DataTypes.STRING,
    salesforceId: DataTypes.STRING,
    agentUID: DataTypes.STRING
};

module.exports = (sequelize: any, DataTypes: any) => {
    class AgentAccountProfile extends Model {
        static associate(models: any) {
            AgentAccountProfile.hasMany(models.AgentAccountProfileSharing, {
                as: 'agentAccountProfileSharings',
                sourceKey: 'id',
                foreignKey: 'agentAccountProfileId'
            });
            AgentAccountProfile.hasMany(models.AgentAccountProfileSharing, {
                as: 'sharedWithAgentAccountProfiles',
                sourceKey: 'id',
                foreignKey: 'sharedAgentAccountProfileId'
            });
            AgentAccountProfile.belongsTo(models.AgentAccount, {
                as: 'agentAccount'
            });
        }

        public static getModelById(id: number, include?: any) {
            return AgentAccountProfile.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return AgentAccountProfile.findOne(query);
        }

        public static getModelCollection(query: any) {
            return AgentAccountProfile.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.agentAccountId) model.agentAccountId = +data.agentAccountId;
            if (data.name) model.name = data.name;
            if (data.profileImageURL) model.profileImageURL = data.profileImageURL;
            if (data.salesforceId) model.salesforceId = data.salesforceId;
            if (data.agentUID) model.agentUID = data.agentUID;

            return AgentAccountProfile.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.agentAccountId) model.agentAccountId = +data.agentAccountId;
            if (data.name) model.name = data.name;
            if (data.profileImageURL) model.profileImageURL = data.profileImageURL;
            if (data.salesforceId) model.salesforceId = data.salesforceId;
            if (data.agentUID) model.agentUID = data.agentUID;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return AgentAccountProfile.destroy({ where, transaction });
        }
    }
    AgentAccountProfile.init(Attributes, {
        sequelize,
        modelName: 'AgentAccountProfile'
    });
    return AgentAccountProfile;
};

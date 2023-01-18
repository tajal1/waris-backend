'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    AgentAccountAgencyId: DataTypes.INTEGER,
    PartnerAccountAgencyId: DataTypes.INTEGER,
    isFavorite: DataTypes.BOOLEAN
};

module.exports = (sequelize: any, DataTypes: any) => {
    class AgentAccountAgencyPartnerAccountAgencyFavorite extends Model {
        static associate(models: any) {
            AgentAccountAgencyPartnerAccountAgencyFavorite.belongsTo(models.AgentAccountAgency, {
                as: 'agentAccountAgency'
            });
            AgentAccountAgencyPartnerAccountAgencyFavorite.belongsTo(models.PartnerAccountAgency, {
                as: 'partnerAccount'
            });
        }

        public static getModelById(id: number, include?: any) {
            return AgentAccountAgencyPartnerAccountAgencyFavorite.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return AgentAccountAgencyPartnerAccountAgencyFavorite.findOne(query);
        }

        public static getModelCollection(query: any) {
            return AgentAccountAgencyPartnerAccountAgencyFavorite.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.AgentAccountAgencyId) model.AgentAccountAgencyId = +data.AgentAccountAgencyId;
            if (data.PartnerAccountAgencyId) model.PartnerAccountAgencyId = +data.PartnerAccountAgencyId;
            if ('isFavorite' in data) model.isFavorite = data.isFavorite;

            return AgentAccountAgencyPartnerAccountAgencyFavorite.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.AgentAccountAgencyId) model.AgentAccountAgencyId = +data.AgentAccountAgencyId;
            if (data.PartnerAccountAgencyId) model.PartnerAccountAgencyId = +data.PartnerAccountAgencyId;
            if ('isFavorite' in data) model.isFavorite = data.isFavorite;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return AgentAccountAgencyPartnerAccountAgencyFavorite.destroy({ where, transaction });
        }
    }
    AgentAccountAgencyPartnerAccountAgencyFavorite.init(Attributes, {
        sequelize,
        modelName: 'AgentAccountAgencyPartnerAccountAgencyFavorite'
    });
    return AgentAccountAgencyPartnerAccountAgencyFavorite;
};

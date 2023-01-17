'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    agencyClientId: DataTypes.INTEGER,
    agentAccountAgencyId: DataTypes.INTEGER,
    timestamp: DataTypes.DATE,
    remarks: DataTypes.TEXT
};

module.exports = (sequelize: any, DataTypes: any) => {
    class AgencyClientMemo extends Model {
        static associate(models: any) {
            AgencyClientMemo.belongsTo(models.AgencyClient, {
                as: 'agencyClient'
            });
            AgencyClientMemo.belongsTo(models.AgentAccountAgency, {
                as: 'agentAccountAgency'
            });
        }

        public static getModelById(id: number, include?: any) {
            return AgencyClientMemo.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return AgencyClientMemo.findOne(query);
        }

        public static getModelCollection(query: any) {
            return AgencyClientMemo.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.agencyClientId) model.agencyClientId = +data.agencyClientId;
            if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
            if (data.timestamp) model.timestamp = data.timestamp;
            if (data.remarks) model.remarks = data.remarks;

            return AgencyClientMemo.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.agencyClientId) model.agencyClientId = +data.agencyClientId;
            if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
            if (data.timestamp) model.timestamp = data.timestamp;
            if (data.remarks) model.remarks = data.remarks;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return AgencyClientMemo.destroy({ where, transaction });
        }
    }
    AgencyClientMemo.init(Attributes, {
        sequelize,
        modelName: 'AgencyClientMemo'
    });
    return AgencyClientMemo;
};

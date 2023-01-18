'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    partnerAccountAgencyId: DataTypes.INTEGER,
    agentAccountAgencyId: DataTypes.INTEGER,
    timestamp: DataTypes.DATE,
    remarks: DataTypes.TEXT
};

module.exports = (sequelize: any, DataTypes: any) => {
    class PartnerAccountAgencyAgentAccountAgencyMemo extends Model {
        static associate(models: any) {
            PartnerAccountAgencyAgentAccountAgencyMemo.belongsTo(models.AgentAccountAgency, {
                as: 'agentAccountAgency'
            });
            PartnerAccountAgencyAgentAccountAgencyMemo.belongsTo(models.PartnerAccountAgency, {
                as: 'partnerAccountAgency'
            });
        }

        public static getModelById(id: number, include?: any) {
            return PartnerAccountAgencyAgentAccountAgencyMemo.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return PartnerAccountAgencyAgentAccountAgencyMemo.findOne(query);
        }

        public static getModelCollection(query: any) {
            return PartnerAccountAgencyAgentAccountAgencyMemo.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
            if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
            if (data.timestamp) model.timestamp = data.timestamp;
            if (data.remarks) model.remarks = data.remarks;

            return PartnerAccountAgencyAgentAccountAgencyMemo.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
            if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
            if (data.timestamp) model.timestamp = data.timestamp;
            if (data.remarks) model.remarks = data.remarks;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return PartnerAccountAgencyAgentAccountAgencyMemo.destroy({ where, transaction });
        }
    }
    PartnerAccountAgencyAgentAccountAgencyMemo.init(Attributes, {
        sequelize,
        modelName: 'PartnerAccountAgencyAgentAccountAgencyMemo'
    });
    return PartnerAccountAgencyAgentAccountAgencyMemo;
};

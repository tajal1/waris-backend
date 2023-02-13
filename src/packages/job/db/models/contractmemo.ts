'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    contractId: DataTypes.INTEGER,
    agentAccountAgencyId: DataTypes.INTEGER,
    timeStamp: DataTypes.DATE,
    remarks: DataTypes.TEXT
};

module.exports = (sequelize: any, DataTypes: any) => {
    class ContractMemo extends Model {
        static associate(models: any) {
            ContractMemo.belongsTo(models.Contract, {
                as: 'contract'
            });
        }

        public static getModelById(id: number, include?: any) {
            return ContractMemo.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return ContractMemo.findOne(query);
        }

        public static getModelCollection(query: any) {
            return ContractMemo.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.contractId) model.contractId = +data.contractId;
            if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
            if (data.timeStamp) model.timeStamp = data.timeStamp;
            if (data.remarks) model.remarks = data.remarks;

            return ContractMemo.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.contractId) model.contractId = +data.contractId;
            if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
            if (data.timeStamp) model.timeStamp = data.timeStamp;
            if (data.remarks) model.remarks = data.remarks;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return ContractMemo.destroy({ where, transaction });
        }
    }
    ContractMemo.init(Attributes, {
        sequelize,
        modelName: 'ContractMemo'
    });
    return ContractMemo;
};

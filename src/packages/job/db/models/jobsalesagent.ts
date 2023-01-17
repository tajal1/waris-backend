'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    jobId: DataTypes.STRING,
    agentAccountAgencyId: DataTypes.INTEGER
};

module.exports = (sequelize: any, DataTypes: any) => {
    class JobSalesAgent extends Model {
        static associate(models: any) {}

        public static getModelById(id: number, include?: any) {
            return JobSalesAgent.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return JobSalesAgent.findOne(query);
        }

        public static getModelCollection(query: any) {
            return JobSalesAgent.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.jobId) model.jobId = data.jobId;
            if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;

            return JobSalesAgent.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.jobId) model.jobId = data.jobId;
            if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return JobSalesAgent.destroy({ where, transaction });
        }
    }
    JobSalesAgent.init(Attributes, {
        sequelize,
        modelName: 'JobSalesAgent'
    });
    return JobSalesAgent;
};

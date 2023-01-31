'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    jobProgressId: DataTypes.INTEGER,
    agentAccountAgencyId: DataTypes.INTEGER,
    timeStamp: DataTypes.DATE,
    remarks: DataTypes.TEXT
};

module.exports = (sequelize: any, DataTypes: any) => {
    class JobProgressMemo extends Model {
        static associate(models: any) {
            JobProgressMemo.belongsTo(models.JobProgress, {
                as: 'jobProgress'
            });
        }

        public static getModelById(id: number, include?: any) {
            return JobProgressMemo.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return JobProgressMemo.findOne(query);
        }

        public static getModelCollection(query: any) {
            return JobProgressMemo.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.jobProgressId) model.jobProgressId = +data.jobProgressId;
            if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
            if (data.timeStamp) model.timeStamp = data.timeStamp;
            if (data.remarks) model.remarks = data.remarks;

            return JobProgressMemo.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.jobProgressId) model.jobProgressId = +data.jobProgressId;
            if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
            if (data.timeStamp) model.timeStamp = data.timeStamp;
            if (data.remarks) model.remarks = data.remarks;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return JobProgressMemo.destroy({ where, transaction });
        }
    }
    JobProgressMemo.init(Attributes, {
        sequelize,
        modelName: 'JobProgressMemo'
    });
    return JobProgressMemo;
};

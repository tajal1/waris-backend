'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    jobProgressId: DataTypes.INTEGER,
    date: DataTypes.DATE,
    filter: DataTypes.TEXT,
    evaluation: DataTypes.TEXT
};

module.exports = (sequelize: any, DataTypes: any) => {
    class JobProgressEvaluation extends Model {
        static associate(models: any) {
            JobProgressEvaluation.belongsTo(models.JobProgress, {
                as: 'jobProgress'
            });
        }

        public static getModelById(id: number, include?: any) {
            return JobProgressEvaluation.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return JobProgressEvaluation.findOne(query);
        }

        public static getModelCollection(query: any) {
            return JobProgressEvaluation.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.jobProgressId) model.jobProgressId = +data.jobProgressId;
            if (data.date) model.date = data.date;
            if (data.filter) model.filter = data.filter;
            if (data.evaluation) model.evaluation = data.evaluation;

            return JobProgressEvaluation.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.jobProgressId) model.jobProgressId = +data.jobProgressId;
            if (data.date) model.date = data.date;
            if (data.filter) model.filter = data.filter;
            if (data.evaluation) model.evaluation = data.evaluation;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return JobProgressEvaluation.destroy({ where, transaction });
        }
    }
    JobProgressEvaluation.init(Attributes, {
        sequelize,
        modelName: 'JobProgressEvaluation'
    });
    return JobProgressEvaluation;
};

'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    contractType: DataTypes.ENUM('fulltime', 'contract', 'dispatch', 'subcontracting'),
    period: DataTypes.DATE,
    jobId: DataTypes.STRING,
    jobTitle: DataTypes.STRING,
    jobProgressId: DataTypes.INTEGER,
    agencyClientId: DataTypes.INTEGER,
    clientName: DataTypes.STRING,
    partnerAccountAgencyId: DataTypes.INTEGER,
    partnerName: DataTypes.STRING,
    status: DataTypes.ENUM('unconfirmed', 'yes', 'no'),
    remarks: DataTypes.TEXT
};

module.exports = (sequelize: any, DataTypes: any) => {
    class OperationReport extends Model {
        static associate(models: any) {}

        public static getModelById(id: number, include?: any) {
            return OperationReport.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return OperationReport.findOne(query);
        }

        public static getModelCollection(query: any) {
            return OperationReport.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.contractType) model.contractType = data.contractType;
            if (data.period) model.period = data.period;
            if (data.jobId) model.jobId = data.jobId;
            if (data.jobTitle) model.jobTitle = data.jobTitle;
            if (data.jobProgressId) model.jobProgressId = +data.jobProgressId;
            if (data.agencyClientId) model.agencyClientId = +data.agencyClientId;
            if (data.clientName) model.clientName = data.clientName;
            if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
            if (data.partnerName) model.partnerName = data.partnerName;
            if (data.status) model.status = data.status;
            if (data.remarks) model.remarks = data.remarks;

            return OperationReport.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.contractType) model.contractType = data.contractType;
            if (data.period) model.period = data.period;
            if (data.jobId) model.jobId = data.jobId;
            if (data.jobTitle) model.jobTitle = data.jobTitle;
            if (data.jobProgressId) model.jobProgressId = +data.jobProgressId;
            if (data.agencyClientId) model.agencyClientId = +data.agencyClientId;
            if (data.clientName) model.clientName = data.clientName;
            if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
            if (data.partnerName) model.partnerName = data.partnerName;
            if (data.status) model.status = data.status;
            if (data.remarks) model.remarks = data.remarks;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return OperationReport.destroy({ where, transaction });
        }
    }
    OperationReport.init(Attributes, {
        sequelize,
        modelName: 'OperationReport'
    });
    return OperationReport;
};

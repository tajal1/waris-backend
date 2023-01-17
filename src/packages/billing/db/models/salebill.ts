'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    jobProgressId: DataTypes.INTEGER,
    jobId: DataTypes.INTEGER,
    agencyId: DataTypes.INTEGER,
    quotationId: DataTypes.INTEGER,
    saleBillUID: DataTypes.STRING,
    invoiceTitle: DataTypes.STRING,
    issueDate: DataTypes.DATE,
    remarks: DataTypes.TEXT
};

module.exports = (sequelize: any, DataTypes: any) => {
    class SaleBill extends Model {
        static associate(models: any) {
            SaleBill.hasMany(models.SaleBillMonth, {
                as: 'saleBillMonths',
                sourceKey: 'id',
                foreignKey: 'saleBillId'
            });
            SaleBill.belongsTo(models.Quotation, {
                as: 'quotation'
            });
        }

        public static getModelById(id: number, include?: any) {
            return SaleBill.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return SaleBill.findOne(query);
        }

        public static getModelCollection(query: any) {
            return SaleBill.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.jobProgressId) model.jobProgressId = +data.jobProgressId;
            if (data.jobId) model.jobId = +data.jobId;
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.quotationId) model.quotationId = +data.quotationId;
            if (data.saleBillUID) model.saleBillUID = data.saleBillUID;
            if (data.invoiceTitle) model.invoiceTitle = data.invoiceTitle;
            if (data.issueDate) model.issueDate = data.issueDate;
            if (data.remarks) model.remarks = data.remarks;

            return SaleBill.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.jobProgressId) model.jobProgressId = +data.jobProgressId;
            if (data.jobId) model.jobId = +data.jobId;
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.quotationId) model.quotationId = +data.quotationId;
            if (data.saleBillUID) model.saleBillUID = data.saleBillUID;
            if (data.invoiceTitle) model.invoiceTitle = data.invoiceTitle;
            if (data.issueDate) model.issueDate = data.issueDate;
            if (data.remarks) model.remarks = data.remarks;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return SaleBill.destroy({ where, transaction });
        }
    }
    SaleBill.init(Attributes, {
        sequelize,
        modelName: 'SaleBill'
    });
    return SaleBill;
};

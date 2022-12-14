'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class SaleBill extends Model {
        static associate(models) {
            SaleBill.hasMany(models.SaleMonth, { as: 'saleMonths', sourceKey: 'id', foreignKey: 'saleBillId' });
            SaleBill.belongsTo(models.Quotation, { as: 'quotation' });
        }
    }
    SaleBill.init(
        {
            jobProgressId: DataTypes.INTEGER,
            quotationId: DataTypes.INTEGER,
            jobId: DataTypes.INTEGER,
            agencyId: DataTypes.INTEGER,
            invoiceTitle: DataTypes.STRING,
            saleBillUID: DataTypes.STRING,
            issueDate: DataTypes.INTEGER.UNSIGNED,
            isProcessed: DataTypes.BOOLEAN,
            isReviewed: DataTypes.BOOLEAN,
            remarks: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'SaleBill'
        }
    );
    SaleBill.getSaleBillById = (id, include = null) => {
        return SaleBill.findByPk(id, { include });
    };
    SaleBill.getSaleBill = (query) => {
        return SaleBill.findOne(query);
    };
    SaleBill.getSaleBills = (query) => {
        return SaleBill.findAndCountAll(query);
    };
    SaleBill.createSaleBill = (data) => {
        const model = {};
        if (data.jobProgressId) model.jobProgressId = +data.jobProgressId;
        if (data.quotationId) model.quotationId = +data.quotationId;
        if (data.jobId) model.jobId = +data.jobId;
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.invoiceTitle) model.invoiceTitle = data.invoiceTitle;
        if (data.saleBillUID) model.saleBillUID = data.saleBillUID;
        if (data.issueDate) model.issueDate = +data.issueDate;
        if (data.isProcessed) model.isProcessed = data.isProcessed;
        if (data.isReviewed) model.isReviewed = data.isReviewed;
        if (data.remarks) model.remarks = data.remarks;

        return SaleBill.create(model);
    };
    SaleBill.updateSaleBill = (model, data) => {
        if (data.jobProgressId) model.jobProgressId = +data.jobProgressId;
        if (data.quotationId) model.quotationId = +data.quotationId;
        if (data.jobId) model.jobId = +data.jobId;
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.invoiceTitle) model.invoiceTitle = data.invoiceTitle;
        if (data.saleBillUID) model.saleBillUID = data.saleBillUID;
        if (data.issueDate) model.issueDate = +data.issueDate;
        if (data.isProcessed) model.isProcessed = data.isProcessed;
        if (data.isReviewed) model.isReviewed = data.isReviewed;
        if (data.remarks) model.remarks = data.remarks;

        return model.save();
    };
    SaleBill.deleteSaleBill = (where) => {
        return SaleBill.destroy({ where });
    };
    return SaleBill;
};

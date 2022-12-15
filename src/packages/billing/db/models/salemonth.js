'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class SaleMonth extends Model {
        static associate(models) {
            SaleMonth.belongsTo(models.SaleBill, { as: 'saleBill' });
        }
    }
    SaleMonth.init(
        {
            saleBillId: DataTypes.INTEGER,
            expectedBillingDate: DataTypes.INTEGER.UNSIGNED,
            expAmount: DataTypes.INTEGER,
            billAmount: DataTypes.STRING,
            memo: DataTypes.STRING,
            isSaleRequestConfirmed: DataTypes.BOOLEAN,
            isProcessed: DataTypes.BOOLEAN
        },
        {
            sequelize,
            modelName: 'SaleMonth'
        }
    );
    SaleMonth.getSaleMonthById = (id, include = null) => {
        return SaleMonth.findByPk(id, { include });
    };
    SaleMonth.getSaleMonth = (query) => {
        return SaleMonth.findOne(query);
    };
    SaleMonth.getSaleMonths = (query) => {
        return SaleMonth.findAndCountAll(query);
    };
    SaleMonth.createSaleMonth = (data) => {
        const model = {};
        if (data.saleBillId) model.saleBillId = +data.saleBillId;
        if (data.expectedBillingDate) model.expectedBillingDate = +data.expectedBillingDate;
        if (data.billAmount) model.billAmount = data.billAmount;
        if (data.expAmount) model.expAmount = +data.expAmount;
        if (data.memo) model.memo = data.memo;
        if (data.isSaleRequestConfirmed) model.isSaleRequestConfirmed = data.isSaleRequestConfirmed;
        if (data.isProcessed) model.isProcessed = data.isProcessed;

        return SaleMonth.create(model);
    };
    SaleMonth.updateSaleMonth = (model, data) => {
        if (data.saleBillId) model.saleBillId = +data.saleBillId;
        if (data.expectedBillingDate) model.expectedBillingDate = +data.expectedBillingDate;
        if (data.billAmount) model.billAmount = data.billAmount;
        if (data.expAmount) model.expAmount = +data.expAmount;
        if (data.memo) model.memo = data.memo;
        if (data.isSaleRequestConfirmed) model.isSaleRequestConfirmed = data.isSaleRequestConfirmed;
        if (data.isProcessed) model.isProcessed = data.isProcessed;

        return model.save();
    };
    SaleMonth.deleteSaleMonth = (where) => {
        return SaleMonth.destroy({ where });
    };
    return SaleMonth;
};

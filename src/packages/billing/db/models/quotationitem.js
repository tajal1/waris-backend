'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class QuotationItem extends Model {
        static associate(models) {
            QuotationItem.belongsTo(models.Quotation, { as: 'quotation' });
        }
    }
    QuotationItem.init(
        {
            quotationId: DataTypes.INTEGER,
            name: DataTypes.STRING,
            unitPrice: DataTypes.INTEGER,
            taxRate: DataTypes.INTEGER,
            quantity: DataTypes.INTEGER,
            unit: DataTypes.STRING,
            price: DataTypes.STRING,
            isTaxed: DataTypes.BOOLEAN,
            tax: DataTypes.STRING,
            remarks: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'QuotationItem'
        }
    );
    QuotationItem.getQuotationItemById = (id, include = null) => {
        return QuotationItem.findByPk(id, { include });
    };
    QuotationItem.getQuotationItem = (query) => {
        return QuotationItem.findOne(query);
    };
    QuotationItem.getQuotationItems = (query) => {
        return QuotationItem.findAndCountAll(query);
    };
    QuotationItem.createQuotationItem = (data) => {
        const model = {};
        if (data.quotationId) model.quotationId = +data.quotationId;
        if (data.name) model.name = data.name;
        if (data.taxRate) model.taxRate = +data.taxRate;
        if (data.unitPrice) model.unitPrice = +data.unitPrice;
        if (data.quantity) model.quantity = +data.quantity;
        if (data.unit) model.unit = data.unit;
        if (data.price) model.price = data.price;
        if (data.isTaxed) model.isTaxed = data.isTaxed;
        if (data.tax) model.tax = data.tax;
        if (data.remarks) model.remarks = data.remarks;

        return QuotationItem.create(model);
    };
    QuotationItem.updateQuotationItem = (model, data) => {
        if (data.quotationId) model.quotationId = +data.quotationId;
        if (data.name) model.name = data.name;
        if (data.taxRate) model.taxRate = +data.taxRate;
        if (data.unitPrice) model.unitPrice = +data.unitPrice;
        if (data.quantity) model.quantity = +data.quantity;
        if (data.unit) model.unit = data.unit;
        if (data.price) model.price = data.price;
        if (data.isTaxed) model.isTaxed = data.isTaxed;
        if (data.tax) model.tax = data.tax;
        if (data.remarks) model.remarks = data.remarks;

        return model.save();
    };
    QuotationItem.deleteQuotationItem = (where) => {
        return QuotationItem.destroy({ where });
    };
    return QuotationItem;
};

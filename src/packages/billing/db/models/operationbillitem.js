'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class OperationBillItem extends Model {
        static associate(models) {
            OperationBillItem.belongsTo(models.OperationBill, {
                as: 'operationBill'
            });
        }
    }
    OperationBillItem.init(
        {
            operationBillId: DataTypes.INTEGER,
            type: DataTypes.Enum('job','expense'),
            isTaxedUnitPrice: DataTypes.INTEGER,
            taxRate: DataTypes.INTEGER,
            tax: DataTypes.INTEGER,
            name: DataTypes.STRING,
            unitPrice: DataTypes.STRING,
            quantity: DataTypes.INTEGER,
            unit: DataTypes.STRING,
            price: DataTypes.STRING,
            consumptionTax: DataTypes.STRING,
            withholdingTax: DataTypes.STRING,
            texedPrice: DataTypes.STRING,
            remarks: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'OperationBillItem'
        }
    );
    OperationBillItem.getOperationBillItemById = (id, include = null) => {
        return OperationBillItem.findByPk(id, { include });
    };
    OperationBillItem.getOperationBillItem = (query) => {
        return OperationBillItem.findOne(query);
    };
    OperationBillItem.getOperationBillItems = (query) => {
        return OperationBillItem.findAndCountAll(query);
    };
    OperationBillItem.createOperationBillItem = (data) => {
        const model = {};
        if (data.operationBillId) model.operationBillId = +data.operationBillId;
        if (data.name) model.name = data.name;
        if (data.type) model.type = data.type;
        if (data.isTaxedUnitPrice) model.isTaxedUnitPrice = +data.isTaxedUnitPrice;
        if (data.taxRate) model.taxRate = +data.taxRate;
        if (data.tax) model.tax = +data.tax;
        if (data.unitPrice) model.unitPrice = data.unitPrice;
        if (data.quantity) model.quantity = +data.quantity;
        if (data.unit) model.unit = data.unit;
        if (data.price) model.price = data.price;
        if (data.consumptionTax) model.consumptionTax = data.consumptionTax;
        if (data.withholdingTax) model.withholdingTax = data.withholdingTax;
        if (data.texedPrice) model.texedPrice = data.texedPrice;
        if (data.remarks) model.remarks = data.remarks;

        return OperationBillItem.create(model);
    };
    OperationBillItem.updateOperationBillItem = (model, data) => {
        if (data.operationBillId) model.operationBillId = +data.operationBillId;
        if (data.name) model.name = data.name;
        if (data.type) model.type = data.type;
        if (data.isTaxedUnitPrice) model.isTaxedUnitPrice = +data.isTaxedUnitPrice;
        if (data.taxRate) model.taxRate = +data.taxRate;
        if (data.tax) model.tax = +data.tax;
        if (data.unitPrice) model.unitPrice = data.unitPrice;
        if (data.quantity) model.quantity = +data.quantity;
        if (data.unit) model.unit = data.unit;
        if (data.price) model.price = data.price;
        if (data.consumptionTax) model.consumptionTax = data.consumptionTax;
        if (data.withholdingTax) model.withholdingTax = data.withholdingTax;
        if (data.texedPrice) model.texedPrice = data.texedPrice;
        if (data.remarks) model.remarks = data.remarks;

        return model.save();
    };
    OperationBillItem.deleteOperationBillItem = (where) => {
        return OperationBillItem.destroy({ where });
    };
    return OperationBillItem;
};

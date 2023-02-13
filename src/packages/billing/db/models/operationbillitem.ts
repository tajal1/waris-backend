'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    operationBillId: DataTypes.INTEGER,
    type: DataTypes.ENUM('job', 'expense'),
    name: DataTypes.STRING,
    unitPrice: DataTypes.FLOAT,
    isTaxedUnitPrice: DataTypes.BOOLEAN,
    quantity: DataTypes.INTEGER,
    unit: DataTypes.ENUM('subject', 'month', 'time', 'day'),
    taxRate: DataTypes.FLOAT,
    tax: DataTypes.FLOAT,
    price: DataTypes.FLOAT,
    remarks: DataTypes.TEXT
};

module.exports = (sequelize: any, DataTypes: any) => {
    class OperationBillItem extends Model {
        static associate(models: any) {
            OperationBillItem.belongsTo(models.OperationBill, {
                as: 'operationBill'
            });
        }

        public static getModelById(id: number, include?: any) {
            return OperationBillItem.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return OperationBillItem.findOne(query);
        }

        public static getModelCollection(query: any) {
            return OperationBillItem.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.operationBillId) model.operationBillId = +data.operationBillId;
            if (data.type) model.type = data.type;
            if (data.name) model.name = data.name;
            if (data.unitPrice) model.unitPrice = +data.unitPrice;
            if ('isTaxedUnitPrice' in data) model.isTaxedUnitPrice = data.isTaxedUnitPrice;
            if (data.quantity) model.quantity = +data.quantity;
            if (data.unit) model.unit = data.unit;
            if (data.taxRate) model.taxRate = +data.taxRate;
            if (data.tax) model.tax = +data.tax;
            if (data.price) model.price = +data.price;
            if (data.remarks) model.remarks = data.remarks;

            return OperationBillItem.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.operationBillId) model.operationBillId = +data.operationBillId;
            if (data.type) model.type = data.type;
            if (data.name) model.name = data.name;
            if (data.unitPrice) model.unitPrice = +data.unitPrice;
            if ('isTaxedUnitPrice' in data) model.isTaxedUnitPrice = data.isTaxedUnitPrice;
            if (data.quantity) model.quantity = +data.quantity;
            if (data.unit) model.unit = data.unit;
            if (data.taxRate) model.taxRate = +data.taxRate;
            if (data.tax) model.tax = +data.tax;
            if (data.price) model.price = +data.price;
            if (data.remarks) model.remarks = data.remarks;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return OperationBillItem.destroy({ where, transaction });
        }
    }
    OperationBillItem.init(Attributes, {
        sequelize,
        modelName: 'OperationBillItem'
    });
    return OperationBillItem;
};
